use futures_util::StreamExt;
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::path::PathBuf;
use std::process::Stdio;
use std::time::Duration;
use sysinfo::System;
use tauri::{AppHandle, Emitter};
use tokio::io::{AsyncBufReadExt, AsyncWriteExt, BufReader};
use tokio::process::Command;

#[cfg(target_os = "windows")]
use std::os::windows::process::CommandExt;

#[cfg(target_os = "windows")]
const CREATE_NO_WINDOW: u32 = 0x08000000;

const HF_MANIFEST_URL: &str =
    "https://huggingface.co/natekk/frame-models/resolve/main/manifest.json";
const OLLAMA_WINDOWS_INSTALLER_URL: &str =
    "https://ollama.com/download/OllamaSetup.exe";

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct QuantRecommendation {
    pub quant: String,
    pub num_ctx: u32,
    pub reason: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct HardwareProfile {
    pub cpu_name: String,
    pub cpu_cores: usize,
    pub total_ram_gb: f64,
    pub available_ram_gb: f64,
    pub gpu_name: String,
    pub gpu_vendor: String,
    pub vram_total_gb: Option<f64>,
    pub vram_free_gb: Option<f64>,
    pub is_apple_silicon: bool,
    pub ollama_installed: bool,
    pub ollama_path: Option<String>,
    pub ollama_running: bool,
    pub model_installed: bool,
    pub installed_models: Vec<String>,
    pub recommended: QuantRecommendation,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ProgressEvent {
    pub stage: String,
    pub message: String,
    pub progress: u8,
    pub downloaded_mb: Option<f64>,
    pub total_mb: Option<f64>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct QuantAsset {
    pub quant: String,
    pub num_ctx: u32,
    pub size_bytes: u64,
    pub gguf_filename: String,
    pub modelfile_filename: String,
    pub gguf_url: String,
    pub modelfile_url: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ModelManifestEntry {
    pub id: String,
    pub display_name: String,
    pub version: String,
    pub is_preview: bool,
    pub ollama_tag: String,
    pub release_notes: Option<String>,
    pub quants: HashMap<String, QuantAsset>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct RemoteModelManifest {
    pub schema_version: u32,
    pub updated_at: String,
    pub models: Vec<ModelManifestEntry>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct InstalledModelRecord {
    pub model_id: String,
    pub display_name: String,
    pub version: String,
    pub quant: String,
    pub ollama_tag: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ModelStatusReport {
    pub visible_models: Vec<ModelManifestEntry>,
    pub active_model: Option<ModelManifestEntry>,
    pub installed: Option<InstalledModelRecord>,
    pub installed_ollama_tags: Vec<String>,
    pub update_available: bool,
    pub latest_version: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SetupResult {
    pub success: bool,
    pub model_id: String,
    pub display_name: String,
    pub ollama_tag: String,
    pub version: String,
    pub quant: String,
    pub num_ctx: u32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ChatMessageInput {
    pub role: String,
    pub content: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ChatChunkEvent {
    pub request_id: String,
    pub thinking: Option<String>,
    pub content: Option<String>,
    pub done: bool,
    pub error: Option<String>,
}

#[derive(Debug, Deserialize)]
struct OllamaTagsResponse {
    models: Option<Vec<OllamaTagItem>>,
}

#[derive(Debug, Deserialize)]
struct OllamaTagItem {
    name: String,
}

fn round1(val: f64) -> f64 {
    (val * 10.0).round() / 10.0
}

fn default_app_models_dir() -> PathBuf {
    #[cfg(target_os = "windows")]
    {
        if let Ok(local_app_data) = std::env::var("LOCALAPPDATA") {
            return PathBuf::from(local_app_data).join("Frame").join("models");
        }
    }
    std::env::temp_dir().join("frame-models")
}

fn installed_record_path() -> PathBuf {
    default_app_models_dir().join("installed.json")
}

fn read_installed_record() -> Option<InstalledModelRecord> {
    let path = installed_record_path();
    let content = std::fs::read_to_string(path).ok()?;
    serde_json::from_str(&content).ok()
}

fn write_installed_record(record: &InstalledModelRecord) -> Result<(), String> {
    let path = installed_record_path();
    if let Some(parent) = path.parent() {
        std::fs::create_dir_all(parent).map_err(|e| e.to_string())?;
    }
    let json = serde_json::to_string_pretty(record).map_err(|e| e.to_string())?;
    std::fs::write(path, json).map_err(|e| e.to_string())
}

/// Compare version strings such as "1.0.0" > "1.0.0-preview.1" and "2.0.0-preview.1" > "1.0.0".
fn parse_semver_key(v: &str) -> (u32, u32, u32, u8, u32) {
    let trimmed = v.trim().trim_start_matches('v');
    let mut parts = trimmed.splitn(2, '-');
    let core = parts.next().unwrap_or("0.0.0");
    let pre = parts.next();

    let mut nums = core.split('.').map(|s| s.parse::<u32>().unwrap_or(0));
    let major = nums.next().unwrap_or(0);
    let minor = nums.next().unwrap_or(0);
    let patch = nums.next().unwrap_or(0);

    match pre {
        None => (major, minor, patch, 1, 0), // Stable ranks above prerelease of same core
        Some(pre_str) => {
            let pre_num = pre_str
                .split('.')
                .last()
                .and_then(|s| s.parse::<u32>().ok())
                .unwrap_or(0);
            (major, minor, patch, 0, pre_num)
        }
    }
}

/// Applies the exact Preview / Stable visibility & priority rule:
/// - If latest overall is NOT preview -> show ONLY latest overall.
/// - If latest overall IS preview AND an older non-preview exists -> show BOTH with preview first.
/// - If latest overall IS preview AND no non-preview exists -> show ONLY latest preview.
fn select_visible_models(models: &[ModelManifestEntry]) -> Vec<ModelManifestEntry> {
    if models.is_empty() {
        return vec![];
    }

    let mut sorted = models.to_vec();
    sorted.sort_by(|a, b| parse_semver_key(&b.version).cmp(&parse_semver_key(&a.version)));

    let latest_overall = sorted[0].clone();
    if !latest_overall.is_preview {
        return vec![latest_overall];
    }

    let latest_stable = sorted.iter().find(|m| !m.is_preview).cloned();
    match latest_stable {
        Some(stable) => vec![latest_overall, stable],
        None => vec![latest_overall],
    }
}

fn fallback_manifest() -> RemoteModelManifest {
    let mut quants = HashMap::new();
    for (q, ctx, size) in [
        ("Q4_K_M", 3072u32, 2_815_884_288u64),
        ("Q5_K_M", 4096u32, 3_178_134_528u64),
        ("Q8_0", 6144u32, 4_610_577_408u64),
    ] {
        let q_lower = q.to_lowercase();
        quants.insert(
            q.to_string(),
            QuantAsset {
                quant: q.to_string(),
                num_ctx: ctx,
                size_bytes: size,
                gguf_filename: format!("Qwen3.5-4B.{q}.gguf"),
                modelfile_filename: format!("Modelfile.{q_lower}"),
                gguf_url: format!(
                    "https://huggingface.co/natekk/frame-models/resolve/main/frame-1-preview/Qwen3.5-4B.{q}.gguf"
                ),
                modelfile_url: format!(
                    "https://huggingface.co/natekk/frame-models/resolve/main/frame-1-preview/Modelfile.{q_lower}"
                ),
            },
        );
    }

    RemoteModelManifest {
        schema_version: 1,
        updated_at: "2026-12-09T15:30:00Z".to_string(),
        models: vec![ModelManifestEntry {
            id: "frame-1-preview".to_string(),
            display_name: "Frame 1 Preview".to_string(),
            version: "1.0.0-preview.1".to_string(),
            is_preview: true,
            ollama_tag: "frame-1-preview-4b".to_string(),
            release_notes: Some("Frame 1 Preview 4B GGUF weights.".to_string()),
            quants,
        }],
    }
}

async fn fetch_remote_manifest() -> RemoteModelManifest {
    let client = match reqwest::Client::builder()
        .timeout(Duration::from_secs(4))
        .build()
    {
        Ok(c) => c,
        Err(_) => return fallback_manifest(),
    };

    match client.get(HF_MANIFEST_URL).send().await {
        Ok(resp) if resp.status().is_success() => resp
            .json::<RemoteModelManifest>()
            .await
            .unwrap_or_else(|_| fallback_manifest()),
        _ => fallback_manifest(),
    }
}

fn resolve_ollama_binary() -> Option<String> {
    #[cfg(target_os = "windows")]
    {
        // Fast instant check first (0 ms, avoids spawning where.exe on standard installs)
        if let Ok(local_app_data) = std::env::var("LOCALAPPDATA") {
            let candidate = PathBuf::from(local_app_data)
                .join("Programs")
                .join("Ollama")
                .join("ollama.exe");
            if candidate.exists() {
                return Some(candidate.to_string_lossy().to_string());
            }
        }
        let mut cmd = std::process::Command::new("where.exe");
        cmd.arg("ollama").creation_flags(CREATE_NO_WINDOW);
        if let Ok(output) = cmd.output() {
            if output.status.success() {
                let stdout = String::from_utf8_lossy(&output.stdout);
                if let Some(first_line) = stdout.lines().map(str::trim).find(|l| !l.is_empty()) {
                    return Some(first_line.to_string());
                }
            }
        }
        None
    }

    #[cfg(not(target_os = "windows"))]
    {
        for candidate in ["/usr/local/bin/ollama", "/opt/homebrew/bin/ollama", "/usr/bin/ollama"] {
            if std::path::Path::new(candidate).exists() {
                return Some(candidate.to_string());
            }
        }
        if let Ok(output) = std::process::Command::new("which").arg("ollama").output() {
            if output.status.success() {
                let stdout = String::from_utf8_lossy(&output.stdout);
                if let Some(first_line) = stdout.lines().map(str::trim).find(|l| !l.is_empty()) {
                    return Some(first_line.to_string());
                }
            }
        }
        None
    }
}

async fn detect_gpu_info(is_apple_silicon: bool, total_ram_gb: f64) -> (String, String, Option<f64>, Option<f64>) {
    if is_apple_silicon {
        return (
            "Apple Silicon".to_string(),
            "Apple".to_string(),
            Some(round1(total_ram_gb)),
            Some(round1(total_ram_gb * 0.7)),
        );
    }

    let mut nvidia_cmd = Command::new("nvidia-smi");
    nvidia_cmd.args([
        "--query-gpu=name,memory.total,memory.free",
        "--format=csv,noheader,nounits",
    ]);
    #[cfg(target_os = "windows")]
    nvidia_cmd.creation_flags(CREATE_NO_WINDOW);

    if let Ok(Ok(output)) = tokio::time::timeout(Duration::from_secs(2), nvidia_cmd.output()).await {
        if output.status.success() {
            let text = String::from_utf8_lossy(&output.stdout);
            if let Some(line) = text.lines().map(str::trim).find(|l| !l.is_empty()) {
                let parts: Vec<&str> = line.split(',').map(str::trim).collect();
                if parts.len() >= 3 {
                    let name = parts[0].to_string();
                    let total_mb = parts[1].parse::<f64>().ok();
                    let free_mb = parts[2].parse::<f64>().ok();
                    return (
                        name,
                        "NVIDIA".to_string(),
                        total_mb.map(|m| round1(m / 1024.0)),
                        free_mb.map(|m| round1(m / 1024.0)),
                    );
                }
            }
        }
    }

    #[cfg(target_os = "windows")]
    {
        let mut ps_cmd = Command::new("powershell");
        ps_cmd.args([
            "-NoProfile",
            "-Command",
            "Get-CimInstance Win32_VideoController | Select-Object Name, AdapterRAM | ConvertTo-Json -Compress",
        ]);
        ps_cmd.creation_flags(CREATE_NO_WINDOW);

        if let Ok(Ok(output)) = tokio::time::timeout(Duration::from_secs(2), ps_cmd.output()).await {
            if output.status.success() {
                let raw = String::from_utf8_lossy(&output.stdout);
                if let Ok(json_val) = serde_json::from_str::<serde_json::Value>(raw.trim()) {
                    let items: Vec<serde_json::Value> = match json_val {
                        serde_json::Value::Array(arr) => arr,
                        obj @ serde_json::Value::Object(_) => vec![obj],
                        _ => vec![],
                    };
                    let mut best_name = String::new();
                    let mut best_vram_bytes: u64 = 0;
                    for item in items {
                        let name = item.get("Name").and_then(|v| v.as_str()).unwrap_or("").to_string();
                        let ram = item.get("AdapterRAM").and_then(|v| v.as_u64()).unwrap_or(0);
                        if !name.is_empty() && (ram >= best_vram_bytes || best_name.is_empty()) {
                            best_name = name;
                            best_vram_bytes = ram;
                        }
                    }
                    if !best_name.is_empty() {
                        let lower = best_name.to_lowercase();
                        let vendor = if lower.contains("amd") || lower.contains("radeon") {
                            "AMD"
                        } else if lower.contains("nvidia") || lower.contains("geforce") || lower.contains("rtx") {
                            "NVIDIA"
                        } else if lower.contains("intel") {
                            "Intel"
                        } else {
                            "Unknown"
                        };
                        let vram_gb = if best_vram_bytes > 0 {
                            Some(round1(best_vram_bytes as f64 / (1024.0 * 1024.0 * 1024.0)))
                        } else {
                            None
                        };
                        return (best_name, vendor.to_string(), vram_gb, None);
                    }
                }
            }
        }
    }

    ("Integrated Graphics".to_string(), "Unknown".to_string(), None, None)
}

fn recommend_quant(
    vram_total_gb: Option<f64>,
    is_apple_silicon: bool,
    total_ram_gb: f64,
) -> QuantRecommendation {
    if is_apple_silicon && total_ram_gb >= 18.0 {
        return QuantRecommendation {
            quant: "Q8_0".to_string(),
            num_ctx: 6144,
            reason: "Apple Silicon >= 18 GB unified memory".to_string(),
        };
    }

    match vram_total_gb {
        Some(vram) if vram >= 12.0 => QuantRecommendation {
            quant: "Q8_0".to_string(),
            num_ctx: 6144,
            reason: format!("{vram:.1} GB VRAM >= 12 GB"),
        },
        Some(vram) if vram >= 6.0 => QuantRecommendation {
            quant: "Q5_K_M".to_string(),
            num_ctx: 4096,
            reason: format!("{vram:.1} GB VRAM (6–10 GB tier)"),
        },
        Some(vram) => QuantRecommendation {
            quant: "Q4_K_M".to_string(),
            num_ctx: 3072,
            reason: format!("{vram:.1} GB VRAM · {total_ram_gb:.0} GB RAM"),
        },
        None => QuantRecommendation {
            quant: "Q4_K_M".to_string(),
            num_ctx: 3072,
            reason: format!("CPU mode · {total_ram_gb:.0} GB RAM"),
        },
    }
}

async fn fetch_ollama_tags() -> Result<Vec<String>, String> {
    let client = reqwest::Client::builder()
        .timeout(Duration::from_secs(2))
        .build()
        .map_err(|e| e.to_string())?;

    let resp = client
        .get("http://127.0.0.1:11434/api/tags")
        .send()
        .await
        .map_err(|e| e.to_string())?;

    if !resp.status().is_success() {
        return Err(format!("Ollama API returned {}", resp.status()));
    }

    let parsed: OllamaTagsResponse = resp.json().await.map_err(|e| e.to_string())?;
    Ok(parsed
        .models
        .unwrap_or_default()
        .into_iter()
        .map(|m| m.name)
        .collect())
}

async fn ensure_ollama_running_with_retries(ollama_bin: &str, max_attempts: usize) -> Result<Vec<String>, String> {
    if let Ok(tags) = fetch_ollama_tags().await {
        return Ok(tags);
    }

    let mut serve_cmd = Command::new(ollama_bin);
    serve_cmd
        .arg("serve")
        .env("OLLAMA_ORIGINS", "*")
        .stdin(Stdio::null())
        .stdout(Stdio::null())
        .stderr(Stdio::null());
    #[cfg(target_os = "windows")]
    serve_cmd.creation_flags(CREATE_NO_WINDOW);

    serve_cmd
        .spawn()
        .map_err(|e| format!("Failed to start Ollama service: {e}"))?;

    for _ in 0..max_attempts {
        tokio::time::sleep(Duration::from_millis(400)).await;
        if let Ok(tags) = fetch_ollama_tags().await {
            return Ok(tags);
        }
    }

    Err("Timed out waiting for local Ollama runtime on port 11434".to_string())
}

async fn ensure_ollama_running(ollama_bin: &str) -> Result<Vec<String>, String> {
    ensure_ollama_running_with_retries(ollama_bin, 20).await
}

fn emit_event(
    app: &AppHandle,
    event_name: &str,
    stage: &str,
    message: impl Into<String>,
    progress: u8,
    downloaded_mb: Option<f64>,
    total_mb: Option<f64>,
) {
    let _ = app.emit(
        event_name,
        ProgressEvent {
            stage: stage.to_string(),
            message: message.into(),
            progress,
            downloaded_mb,
            total_mb,
        },
    );
}

async fn stream_download(
    app: &AppHandle,
    event_name: &str,
    url: &str,
    dest: &PathBuf,
    label: &str,
    base_pct: u8,
    span_pct: u8,
) -> Result<(), String> {
    if let Some(parent) = dest.parent() {
        tokio::fs::create_dir_all(parent)
            .await
            .map_err(|e| format!("Failed to create directory: {e}"))?;
    }

    let client = reqwest::Client::builder()
        .timeout(Duration::from_secs(3600))
        .build()
        .map_err(|e| e.to_string())?;

    let resp = client
        .get(url)
        .send()
        .await
        .map_err(|e| format!("Network error downloading {label}: {e}"))?;

    if !resp.status().is_success() {
        return Err(format!("Download failed ({}) for {label}", resp.status()));
    }

    let total_bytes = resp.content_length().unwrap_or(0);
    let mut file = tokio::fs::File::create(dest)
        .await
        .map_err(|e| format!("Disk error creating {label}: {e}"))?;

    let mut downloaded: u64 = 0;
    let mut last_pct: u8 = 0;
    let mut stream = resp.bytes_stream();

    while let Some(chunk) = stream.next().await {
        let bytes = chunk.map_err(|e| format!("Stream interrupted while downloading {label}: {e}"))?;
        file.write_all(&bytes)
            .await
            .map_err(|e| format!("Disk write error: {e}"))?;
        downloaded += bytes.len() as u64;

        if total_bytes > 0 {
            let ratio = (downloaded as f64 / total_bytes as f64).min(1.0);
            let pct = base_pct + (ratio * span_pct as f64) as u8;
            if pct > last_pct {
                last_pct = pct;
                let dl_mb = round1(downloaded as f64 / (1024.0 * 1024.0));
                let tot_mb = round1(total_bytes as f64 / (1024.0 * 1024.0));
                emit_event(
                    app,
                    event_name,
                    "downloading",
                    format!("Downloading {label}…"),
                    pct,
                    Some(dl_mb),
                    Some(tot_mb),
                );
            }
        }
    }

    file.flush().await.map_err(|e| e.to_string())?;
    Ok(())
}

#[tauri::command]
async fn scan_hardware() -> Result<HardwareProfile, String> {
    // Fast targeted CPU + Memory refresh only (~10 ms instead of enumerating all Windows processes)
    let mut sys = System::new();
    sys.refresh_cpu_list(sysinfo::CpuRefreshKind::everything());
    sys.refresh_memory();

    let cpu_name = sys
        .cpus()
        .first()
        .map(|c| c.brand().trim().to_string())
        .filter(|s| !s.is_empty())
        .unwrap_or_else(|| "Unknown CPU".to_string());
    let cpu_cores = sys.cpus().len();
    let total_ram_gb = round1(sys.total_memory() as f64 / (1024.0 * 1024.0 * 1024.0));
    let available_ram_gb = round1(sys.available_memory() as f64 / (1024.0 * 1024.0 * 1024.0));

    let is_apple_silicon = cfg!(target_os = "macos") && cfg!(target_arch = "aarch64");
    let (gpu_name, gpu_vendor, vram_total_gb, vram_free_gb) =
        detect_gpu_info(is_apple_silicon, total_ram_gb).await;

    let ollama_path = resolve_ollama_binary();
    let ollama_installed = ollama_path.is_some();

    let (ollama_running, installed_models) = match fetch_ollama_tags().await {
        Ok(models) => (true, models),
        Err(_) => {
            if let Some(ref bin) = ollama_path {
                match ensure_ollama_running_with_retries(bin, 6).await {
                    Ok(models) => (true, models),
                    Err(_) => (false, vec![]),
                }
            } else {
                (false, vec![])
            }
        }
    };

    let model_installed = installed_models
        .iter()
        .any(|m| m.starts_with("frame-"));

    let recommended = recommend_quant(vram_total_gb, is_apple_silicon, total_ram_gb);

    Ok(HardwareProfile {
        cpu_name,
        cpu_cores,
        total_ram_gb,
        available_ram_gb,
        gpu_name,
        gpu_vendor,
        vram_total_gb,
        vram_free_gb,
        is_apple_silicon,
        ollama_installed,
        ollama_path,
        ollama_running,
        model_installed,
        installed_models,
        recommended,
    })
}

#[tauri::command]
async fn fetch_model_manifest() -> Result<ModelStatusReport, String> {
    let manifest = fetch_remote_manifest().await;
    let visible_models = select_visible_models(&manifest.models);
    let installed_ollama_tags = fetch_ollama_tags().await.unwrap_or_default();
    let installed = read_installed_record();

    let latest = visible_models.first().cloned();
    let latest_version = latest.as_ref().map(|m| m.version.clone());

    let update_available = match (&installed, &latest) {
        (Some(inst), Some(lat)) => {
            parse_semver_key(&lat.version) > parse_semver_key(&inst.version)
                || !installed_ollama_tags
                    .iter()
                    .any(|t| t.starts_with(&lat.ollama_tag))
        }
        (None, Some(lat)) => !installed_ollama_tags
            .iter()
            .any(|t| t.starts_with(&lat.ollama_tag)),
        _ => false,
    };

    Ok(ModelStatusReport {
        active_model: latest,
        visible_models,
        installed,
        installed_ollama_tags,
        update_available,
        latest_version,
    })
}

#[tauri::command]
async fn install_ollama_silent(app: AppHandle) -> Result<bool, String> {
    if let Some(bin) = resolve_ollama_binary() {
        emit_event(&app, "ollama-install-progress", "starting", "Starting local runtime…", 90, None, None);
        ensure_ollama_running(&bin).await?;
        emit_event(&app, "ollama-install-progress", "done", "Runtime ready", 100, None, None);
        return Ok(true);
    }

    #[cfg(target_os = "windows")]
    {
        let installer_path = std::env::temp_dir().join("OllamaSetup.exe");
        emit_event(
            &app,
            "ollama-install-progress",
            "downloading",
            "Downloading local runtime…",
            5,
            None,
            None,
        );
        stream_download(
            &app,
            "ollama-install-progress",
            OLLAMA_WINDOWS_INSTALLER_URL,
            &installer_path,
            "Ollama Runtime",
            5,
            72,
        )
        .await?;

        emit_event(
            &app,
            "ollama-install-progress",
            "installing",
            "Installing runtime in background…",
            82,
            None,
            None,
        );

        let mut install_cmd = Command::new(&installer_path);
        install_cmd
            .args(["/VERYSILENT", "/NORESTART", "/SUPPRESSMSGBOXES"])
            .creation_flags(CREATE_NO_WINDOW);

        let status = install_cmd
            .status()
            .await
            .map_err(|e| format!("Failed to run Ollama installer: {e}"))?;

        if !status.success() {
            return Err(format!("Ollama installer exited with code {status}"));
        }

        let _ = tokio::fs::remove_file(&installer_path).await;

        emit_event(
            &app,
            "ollama-install-progress",
            "starting",
            "Initializing runtime service…",
            92,
            None,
            None,
        );

        let mut found_bin = None;
        for _ in 0..20 {
            if let Some(b) = resolve_ollama_binary() {
                found_bin = Some(b);
                break;
            }
            tokio::time::sleep(Duration::from_millis(500)).await;
        }
        let bin = found_bin.ok_or_else(|| "Ollama installed, but executable was not found in PATH.".to_string())?;
        ensure_ollama_running(&bin).await?;

        emit_event(&app, "ollama-install-progress", "done", "Runtime ready", 100, None, None);
        return Ok(true);
    }

    #[cfg(not(target_os = "windows"))]
    {
        Err("Automatic silent installation is currently configured for Windows.".to_string())
    }
}

#[tauri::command]
async fn install_frame_model(
    app: AppHandle,
    model_id: String,
    quant: String,
) -> Result<SetupResult, String> {
    let ollama_bin = resolve_ollama_binary().ok_or_else(|| {
        "Local runtime not installed. Install runtime first.".to_string()
    })?;

    emit_event(&app, "model-install-progress", "manifest", "Fetching model manifest…", 4, None, None);
    let manifest = fetch_remote_manifest().await;
    let visible = select_visible_models(&manifest.models);

    let entry = visible
        .iter()
        .find(|m| m.id == model_id)
        .or_else(|| visible.first())
        .cloned()
        .ok_or_else(|| "No model available in remote manifest.".to_string())?;

    let normalized_quant = match quant.trim().to_uppercase().as_str() {
        "Q4_K_M" => "Q4_K_M",
        "Q8_0" => "Q8_0",
        _ => "Q5_K_M",
    };

    let quant_asset = entry
        .quants
        .get(normalized_quant)
        .ok_or_else(|| format!("Quantization {normalized_quant} not found in manifest."))?;

    ensure_ollama_running(&ollama_bin).await?;

    let model_dir = default_app_models_dir().join(&entry.id);
    let modelfile_dest = model_dir.join(&quant_asset.modelfile_filename);
    let gguf_dest = model_dir.join(&quant_asset.gguf_filename);

    emit_event(
        &app,
        "model-install-progress",
        "downloading",
        format!("Downloading {} ({normalized_quant})…", entry.display_name),
        8,
        None,
        Some(round1(quant_asset.size_bytes as f64 / (1024.0 * 1024.0))),
    );

    stream_download(
        &app,
        "model-install-progress",
        &quant_asset.modelfile_url,
        &modelfile_dest,
        &quant_asset.modelfile_filename,
        8,
        3,
    )
    .await?;

    // Download GGUF weights from Hugging Face if missing or incomplete
    let needs_gguf = match tokio::fs::metadata(&gguf_dest).await {
        Ok(meta) => meta.len() != quant_asset.size_bytes,
        Err(_) => true,
    };

    if needs_gguf {
        stream_download(
            &app,
            "model-install-progress",
            &quant_asset.gguf_url,
            &gguf_dest,
            &format!("{} ({normalized_quant})", entry.display_name),
            12,
            72,
        )
        .await?;
    }

    emit_event(
        &app,
        "model-install-progress",
        "registering",
        format!("Registering {}…", entry.display_name),
        88,
        None,
        None,
    );

    let mut create_cmd = Command::new(&ollama_bin);
    create_cmd
        .args([
            "create",
            &entry.ollama_tag,
            "-f",
            &quant_asset.modelfile_filename,
        ])
        .current_dir(&model_dir)
        .stdout(Stdio::piped())
        .stderr(Stdio::piped());
    #[cfg(target_os = "windows")]
    create_cmd.creation_flags(CREATE_NO_WINDOW);

    let mut child = create_cmd
        .spawn()
        .map_err(|e| format!("Failed to register model in Ollama: {e}"))?;

    let app_out = app.clone();
    if let Some(stdout) = child.stdout.take() {
        tokio::spawn(async move {
            let mut reader = BufReader::new(stdout).lines();
            while let Ok(Some(line)) = reader.next_line().await {
                let t = line.trim();
                if !t.is_empty() {
                    emit_event(&app_out, "model-install-progress", "registering", t, 94, None, None);
                }
            }
        });
    }

    let app_err = app.clone();
    if let Some(stderr) = child.stderr.take() {
        tokio::spawn(async move {
            let mut reader = BufReader::new(stderr).lines();
            while let Ok(Some(line)) = reader.next_line().await {
                let t = line.trim();
                if !t.is_empty() {
                    emit_event(&app_err, "model-install-progress", "registering", t, 95, None, None);
                }
            }
        });
    }

    let status = child
        .wait()
        .await
        .map_err(|e| format!("Model registration process error: {e}"))?;

    if !status.success() {
        return Err(format!("Model registration exited with code {status}"));
    }

    let record = InstalledModelRecord {
        model_id: entry.id.clone(),
        display_name: entry.display_name.clone(),
        version: entry.version.clone(),
        quant: normalized_quant.to_string(),
        ollama_tag: entry.ollama_tag.clone(),
    };
    write_installed_record(&record)?;

    emit_event(
        &app,
        "model-install-progress",
        "ready",
        format!("{} ready", entry.display_name),
        100,
        None,
        None,
    );

    Ok(SetupResult {
        success: true,
        model_id: entry.id,
        display_name: entry.display_name,
        ollama_tag: entry.ollama_tag,
        version: entry.version,
        quant: normalized_quant.to_string(),
        num_ctx: quant_asset.num_ctx,
    })
}

#[tauri::command]
async fn ollama_chat_stream(
    app: AppHandle,
    request_id: String,
    model: String,
    messages: Vec<ChatMessageInput>,
    num_ctx: u32,
    temperature: f32,
    think: Option<bool>,
) -> Result<(), String> {
    if fetch_ollama_tags().await.is_err() {
        if let Some(bin) = resolve_ollama_binary() {
            let _ = ensure_ollama_running(&bin).await;
        }
    }

    let client = reqwest::Client::builder()
        .timeout(Duration::from_secs(600))
        .build()
        .map_err(|e| e.to_string())?;

    let mut payload = serde_json::json!({
        "model": model,
        "stream": true,
        "options": {
            "num_ctx": num_ctx,
            "temperature": temperature
        },
        "messages": messages
    });
    if let Some(think_flag) = think {
        payload["think"] = serde_json::json!(think_flag);
    }

    let resp = client
        .post("http://127.0.0.1:11434/api/chat")
        .json(&payload)
        .send()
        .await
        .map_err(|e| format!("Could not reach local Ollama runtime: {e}"))?;

    if !resp.status().is_success() {
        let status = resp.status();
        let body = resp.text().await.unwrap_or_default();
        return Err(format!("Ollama API error ({status}): {body}"));
    }

    let mut stream = resp.bytes_stream();
    let mut buffer = String::new();

    while let Some(chunk_res) = stream.next().await {
        let bytes = chunk_res.map_err(|e| format!("Stream read error: {e}"))?;
        buffer.push_str(&String::from_utf8_lossy(&bytes));

        while let Some(pos) = buffer.find('\n') {
            let line = buffer[..pos].trim().to_string();
            buffer.drain(..=pos);
            if line.is_empty() {
                continue;
            }
            if let Ok(val) = serde_json::from_str::<serde_json::Value>(&line) {
                let thinking = val
                    .get("message")
                    .and_then(|m| m.get("thinking"))
                    .and_then(|v| v.as_str())
                    .map(|s| s.to_string());
                let content = val
                    .get("message")
                    .and_then(|m| m.get("content"))
                    .and_then(|v| v.as_str())
                    .map(|s| s.to_string());
                let done = val.get("done").and_then(|v| v.as_bool()).unwrap_or(false);

                let _ = app.emit(
                    "ollama-chat-chunk",
                    ChatChunkEvent {
                        request_id: request_id.clone(),
                        thinking,
                        content,
                        done,
                        error: None,
                    },
                );
            }
        }
    }

    let _ = app.emit(
        "ollama-chat-chunk",
        ChatChunkEvent {
            request_id,
            thinking: None,
            content: None,
            done: true,
            error: None,
        },
    );

    Ok(())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_updater::Builder::new().build())
        .plugin(tauri_plugin_process::init())
        .invoke_handler(tauri::generate_handler![
            scan_hardware,
            fetch_model_manifest,
            install_ollama_silent,
            install_frame_model,
            ollama_chat_stream
        ])
        .run(tauri::generate_context!())
        .expect("error while running Frame");
}
