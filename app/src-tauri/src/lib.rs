use futures_util::StreamExt;
use serde::{Deserialize, Serialize};
use std::path::PathBuf;
use std::process::Stdio;
use std::time::Duration;
use sysinfo::System;
use tauri::{AppHandle, Emitter};
use tokio::io::{AsyncBufReadExt, AsyncWriteExt, BufReader};
use tokio::process::Command;

const GITHUB_RELEASE_BASE: &str =
    "https://github.com/natekk8/frameai/releases/latest/download";

#[cfg(target_os = "windows")]
use std::os::windows::process::CommandExt;

#[cfg(target_os = "windows")]
const CREATE_NO_WINDOW: u32 = 0x08000000;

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
pub struct SetupProgressEvent {
    pub stage: String,
    pub message: String,
    pub progress: u8,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SetupResult {
    pub success: bool,
    pub model_name: String,
    pub quant: String,
    pub num_ctx: u32,
    pub message: String,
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

fn resolve_ollama_binary() -> Option<String> {
    #[cfg(target_os = "windows")]
    {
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
        if let Ok(local_app_data) = std::env::var("LOCALAPPDATA") {
            let candidate = PathBuf::from(local_app_data)
                .join("Programs")
                .join("Ollama")
                .join("ollama.exe");
            if candidate.exists() {
                return Some(candidate.to_string_lossy().to_string());
            }
        }
        None
    }

    #[cfg(not(target_os = "windows"))]
    {
        if let Ok(output) = std::process::Command::new("which").arg("ollama").output() {
            if output.status.success() {
                let stdout = String::from_utf8_lossy(&output.stdout);
                if let Some(first_line) = stdout.lines().map(str::trim).find(|l| !l.is_empty()) {
                    return Some(first_line.to_string());
                }
            }
        }
        for candidate in ["/usr/local/bin/ollama", "/opt/homebrew/bin/ollama", "/usr/bin/ollama"] {
            if Path::new(candidate).exists() {
                return Some(candidate.to_string());
            }
        }
        None
    }
}

fn detect_gpu_info(is_apple_silicon: bool, total_ram_gb: f64) -> (String, String, Option<f64>, Option<f64>) {
    if is_apple_silicon {
        return (
            "Apple Silicon Unified GPU".to_string(),
            "Apple".to_string(),
            Some(round1(total_ram_gb)),
            Some(round1(total_ram_gb * 0.7)),
        );
    }

    // 1. Try NVIDIA via nvidia-smi
    let mut nvidia_cmd = std::process::Command::new("nvidia-smi");
    nvidia_cmd.args([
        "--query-gpu=name,memory.total,memory.free",
        "--format=csv,noheader,nounits",
    ]);
    #[cfg(target_os = "windows")]
    nvidia_cmd.creation_flags(CREATE_NO_WINDOW);

    if let Ok(output) = nvidia_cmd.output() {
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

    // 2. Windows fallback via WMI Win32_VideoController (AMD / Intel / Integrated)
    #[cfg(target_os = "windows")]
    {
        let mut ps_cmd = std::process::Command::new("powershell");
        ps_cmd.args([
            "-NoProfile",
            "-Command",
            "Get-CimInstance Win32_VideoController | Select-Object Name, AdapterRAM | ConvertTo-Json -Compress",
        ]);
        ps_cmd.creation_flags(CREATE_NO_WINDOW);

        if let Ok(output) = ps_cmd.output() {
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
                        let name = item
                            .get("Name")
                            .and_then(|v| v.as_str())
                            .unwrap_or("")
                            .to_string();
                        let ram = item
                            .get("AdapterRAM")
                            .and_then(|v| v.as_u64())
                            .unwrap_or(0);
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

    ("CPU / Integrated Graphics".to_string(), "Unknown".to_string(), None, None)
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
            reason: if total_ram_gb >= 16.0 {
                format!("{vram:.1} GB VRAM < 6 GB · {total_ram_gb:.0} GB RAM")
            } else {
                format!("{vram:.1} GB VRAM < 6 GB (16 GB RAM recommended)")
            },
        },
        None => QuantRecommendation {
            quant: "Q4_K_M".to_string(),
            num_ctx: 3072,
            reason: if total_ram_gb >= 16.0 {
                format!("No dedicated GPU · {total_ram_gb:.0} GB RAM")
            } else {
                format!("CPU fallback · {total_ram_gb:.0} GB RAM (16 GB recommended)")
            },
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
    let names = parsed
        .models
        .unwrap_or_default()
        .into_iter()
        .map(|m| m.name)
        .collect();
    Ok(names)
}

#[tauri::command]
async fn scan_hardware() -> Result<HardwareProfile, String> {
    let mut sys = System::new_all();
    sys.refresh_all();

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
        detect_gpu_info(is_apple_silicon, total_ram_gb);

    let ollama_path = resolve_ollama_binary();
    let ollama_installed = ollama_path.is_some();

    let (ollama_running, installed_models) = match fetch_ollama_tags().await {
        Ok(models) => (true, models),
        Err(_) => (false, vec![]),
    };

    let model_installed = installed_models
        .iter()
        .any(|m| m.starts_with("frame-1-preview-4b"));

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

fn emit_progress(app: &AppHandle, stage: &str, message: impl Into<String>, progress: u8) {
    let _ = app.emit(
        "ollama-setup-progress",
        SetupProgressEvent {
            stage: stage.to_string(),
            message: message.into(),
            progress,
        },
    );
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

async fn download_release_file(
    app: &AppHandle,
    url: &str,
    dest: &PathBuf,
    label: &str,
    base_pct: u8,
    span_pct: u8,
) -> Result<(), String> {
    if let Some(parent) = dest.parent() {
        tokio::fs::create_dir_all(parent)
            .await
            .map_err(|e| format!("Failed to create directory {}: {e}", parent.display()))?;
    }

    let client = reqwest::Client::builder()
        .timeout(Duration::from_secs(1800))
        .build()
        .map_err(|e| e.to_string())?;

    let resp = client
        .get(url)
        .send()
        .await
        .map_err(|e| format!("Failed to download {label} from GitHub Releases: {e}"))?;

    if !resp.status().is_success() {
        return Err(format!(
            "GitHub Release asset unavailable ({}): {url}",
            resp.status()
        ));
    }

    let total_bytes = resp.content_length().unwrap_or(0);
    let mut file = tokio::fs::File::create(dest)
        .await
        .map_err(|e| format!("Failed to write {}: {e}", dest.display()))?;

    let mut downloaded: u64 = 0;
    let mut last_emitted_pct: u8 = 0;
    let mut stream = resp.bytes_stream();

    while let Some(chunk) = stream.next().await {
        let bytes = chunk.map_err(|e| format!("Download interrupted for {label}: {e}"))?;
        file.write_all(&bytes)
            .await
            .map_err(|e| format!("Disk write error for {label}: {e}"))?;
        downloaded += bytes.len() as u64;

        if total_bytes > 0 {
            let ratio = (downloaded as f64 / total_bytes as f64).min(1.0);
            let pct = base_pct + (ratio * span_pct as f64) as u8;
            if pct > last_emitted_pct {
                last_emitted_pct = pct;
                let dl_mb = downloaded as f64 / (1024.0 * 1024.0);
                let tot_mb = total_bytes as f64 / (1024.0 * 1024.0);
                emit_progress(
                    app,
                    "downloading_model",
                    format!("Downloading {label} ({dl_mb:.0} / {tot_mb:.0} MB)…"),
                    pct,
                );
            }
        }
    }

    file.flush().await.map_err(|e| e.to_string())?;
    Ok(())
}

#[tauri::command]
async fn setup_ollama_model(
    app: AppHandle,
    quant: String,
    gguf_dir: String,
) -> Result<SetupResult, String> {
    let ollama_bin = resolve_ollama_binary().ok_or_else(|| {
        "Ollama CLI not found. Install Ollama first or ensure `ollama` is in PATH.".to_string()
    })?;

    let normalized_quant = match quant.trim().to_uppercase().as_str() {
        "Q4_K_M" => "Q4_K_M",
        "Q8_0" => "Q8_0",
        _ => "Q5_K_M",
    };
    let num_ctx: u32 = match normalized_quant {
        "Q4_K_M" => 3072,
        "Q8_0" => 6144,
        _ => 4096,
    };

    emit_progress(&app, "check_server", "Checking local Ollama server…", 10);

    let mut installed_models = match fetch_ollama_tags().await {
        Ok(m) => m,
        Err(_) => {
            emit_progress(&app, "starting_server", "Starting `ollama serve` in background…", 22);
            let mut serve_cmd = Command::new(&ollama_bin);
            serve_cmd
                .arg("serve")
                .stdin(Stdio::null())
                .stdout(Stdio::null())
                .stderr(Stdio::null());
            #[cfg(target_os = "windows")]
            serve_cmd.creation_flags(CREATE_NO_WINDOW);

            serve_cmd
                .spawn()
                .map_err(|e| format!("Failed to start `ollama serve`: {e}"))?;

            let mut ready_models = None;
            for _ in 0..30 {
                tokio::time::sleep(Duration::from_millis(500)).await;
                if let Ok(m) = fetch_ollama_tags().await {
                    ready_models = Some(m);
                    break;
                }
            }
            ready_models.ok_or_else(|| {
                "Timed out waiting for Ollama server on http://127.0.0.1:11434".to_string()
            })?
        }
    };

    let already_registered = installed_models
        .iter()
        .any(|m| m.starts_with("frame-1-preview-4b"));

    if already_registered {
        emit_progress(
            &app,
            "ready",
            format!("frame-1-preview-4b ({normalized_quant}) is already registered and ready."),
            100,
        );
        return Ok(SetupResult {
            success: true,
            model_name: "frame-1-preview-4b".to_string(),
            quant: normalized_quant.to_string(),
            num_ctx,
            message: "Model ready".to_string(),
        });
    }

    let modelfile_name = format!("Modelfile.{}", normalized_quant.to_lowercase());
    let gguf_filename = format!("Qwen3.5-4B.{normalized_quant}.gguf");

    // 1. Prefer existing local directory when both Modelfile and GGUF are present
    let candidate_dir = PathBuf::from(gguf_dir.trim());
    let local_modelfile = candidate_dir.join(&modelfile_name);
    let local_gguf = candidate_dir
        .join("..")
        .join("frame-1-preview-4b_gguf")
        .join(&gguf_filename);

    let base_dir = if !gguf_dir.trim().is_empty() && local_modelfile.exists() && local_gguf.exists()
    {
        candidate_dir
    } else {
        // 2. Fallback: download Modelfile + GGUF from GitHub Releases into %LOCALAPPDATA%\Frame\models
        let models_root = default_app_models_dir();
        let release_model_dir = models_root.join("frame-1-preview-4b");
        let release_gguf_dir = models_root.join("frame-1-preview-4b_gguf");
        let dl_modelfile = release_model_dir.join(&modelfile_name);
        let dl_gguf = release_gguf_dir.join(&gguf_filename);

        if !dl_modelfile.exists() {
            let mf_url = format!("{GITHUB_RELEASE_BASE}/{modelfile_name}");
            emit_progress(&app, "downloading_model", format!("Fetching {modelfile_name}…"), 26);
            download_release_file(&app, &mf_url, &dl_modelfile, &modelfile_name, 26, 4).await?;
        }
        if !dl_gguf.exists() {
            let gguf_url = format!("{GITHUB_RELEASE_BASE}/{gguf_filename}");
            emit_progress(&app, "downloading_model", format!("Downloading {gguf_filename}…"), 30);
            download_release_file(&app, &gguf_url, &dl_gguf, &gguf_filename, 30, 35).await?;
        }

        release_model_dir
    };

    let modelfile_path = base_dir.join(&modelfile_name);
    let modelfile_content = std::fs::read_to_string(&modelfile_path)
        .map_err(|e| format!("Failed to read {}: {e}", modelfile_path.display()))?;

    let from_line = modelfile_content
        .lines()
        .map(str::trim)
        .find(|line| line.to_uppercase().starts_with("FROM "))
        .ok_or_else(|| format!("Missing FROM directive in {}", modelfile_path.display()))?;

    let rel_gguf = from_line[5..].trim();
    let resolved_gguf = base_dir.join(rel_gguf);
    if !resolved_gguf.exists() {
        return Err(format!(
            "GGUF weights referenced by {} not found at {}",
            modelfile_name,
            resolved_gguf.display()
        ));
    }

    emit_progress(
        &app,
        "creating_model",
        format!("Registering frame-1-preview-4b from {modelfile_name}…"),
        68,
    );

    let mut create_cmd = Command::new(&ollama_bin);
    create_cmd
        .args(["create", "frame-1-preview-4b", "-f", &modelfile_name])
        .current_dir(&base_dir)
        .stdout(Stdio::piped())
        .stderr(Stdio::piped());
    #[cfg(target_os = "windows")]
    create_cmd.creation_flags(CREATE_NO_WINDOW);

    let mut child = create_cmd
        .spawn()
        .map_err(|e| format!("Failed to run `ollama create`: {e}"))?;

    let app_out = app.clone();
    if let Some(stdout) = child.stdout.take() {
        tokio::spawn(async move {
            let mut reader = BufReader::new(stdout).lines();
            while let Ok(Some(line)) = reader.next_line().await {
                let trimmed = line.trim();
                if !trimmed.is_empty() {
                    emit_progress(&app_out, "creating_model", trimmed, 70);
                }
            }
        });
    }

    let app_err = app.clone();
    if let Some(stderr) = child.stderr.take() {
        tokio::spawn(async move {
            let mut reader = BufReader::new(stderr).lines();
            while let Ok(Some(line)) = reader.next_line().await {
                let trimmed = line.trim();
                if !trimmed.is_empty() {
                    emit_progress(&app_err, "creating_model", trimmed, 75);
                }
            }
        });
    }

    let status = child
        .wait()
        .await
        .map_err(|e| format!("`ollama create` process error: {e}"))?;

    if !status.success() {
        return Err(format!("`ollama create` exited with status {status}"));
    }

    installed_models = fetch_ollama_tags().await.unwrap_or_default();
    if !installed_models
        .iter()
        .any(|m| m.starts_with("frame-1-preview-4b"))
    {
        return Err("`ollama create` finished but frame-1-preview-4b was not found in /api/tags".to_string());
    }

    emit_progress(
        &app,
        "ready",
        format!("frame-1-preview-4b ({normalized_quant}) initialized."),
        100,
    );

    Ok(SetupResult {
        success: true,
        model_name: "frame-1-preview-4b".to_string(),
        quant: normalized_quant.to_string(),
        num_ctx,
        message: "Model created and ready".to_string(),
    })
}

#[tauri::command]
fn open_ollama_installer() -> Result<(), String> {
    let url = "https://ollama.com/download";
    #[cfg(target_os = "windows")]
    {
        std::process::Command::new("cmd")
            .args(["/C", "start", "", url])
            .creation_flags(CREATE_NO_WINDOW)
            .spawn()
            .map_err(|e| e.to_string())?;
    }
    #[cfg(target_os = "macos")]
    {
        std::process::Command::new("open")
            .arg(url)
            .spawn()
            .map_err(|e| e.to_string())?;
    }
    #[cfg(all(unix, not(target_os = "macos")))]
    {
        std::process::Command::new("xdg-open")
            .arg(url)
            .spawn()
            .map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            scan_hardware,
            setup_ollama_model,
            open_ollama_installer
        ])
        .run(tauri::generate_context!())
        .expect("error while running Frame Desktop");
}
