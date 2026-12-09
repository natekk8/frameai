# Frame Desktop

**Local UI/UX Architecture Studio & Blueprint Compiler** powered by `Frame 1 Preview` running locally through Ollama.

## Highlights

- **Apple Liquid Glass × Claude Minimalism** — Light-first Sunset Drift studio palette with Dark Mode toggle, Sentient + Geist typography, and tactile spring motion (`0 ms` instant `⌘K` Command Palette).
- **Zero-Config Local Runtime** — Automatically installs the local Ollama runtime silently in the background on Windows, recommends the optimal model precision (`Q4_K_M`, `Q5_K_M`, `Q8_0`) for your GPU/RAM, and downloads weights directly from [Hugging Face (`natekk/frame-models`)](https://huggingface.co/natekk/frame-models).
- **Target-Calibrated Compiler** — Brand-tabbed model picker for **Claude** (`Fable`, `Opus`, `Sonnet`, `Haiku`), **Gemini** (`Carbon`, `Neon`, `Hydrogen`), and **OpenAI** (`Astra`, `Sol`, `Terra`, `Luna`), paired with `React`, `Next.js`, or `HTML` stack contracts and `Full Spec A–Z` depth.
- **Deterministic Contract Verification & Silent Self-Repair** — Built-in `rewardEngine.ts` validates `<discovery_cards>` and `<handoff_prompt>` specs, extracts live `OKLCH` / `#HEX` color palettes, and silently refines missing rules before rendering.
- **Automatic Updates** — Checks for both desktop app updates (signed Tauri v2 Updater via GitHub Releases) and newer model releases (via Hugging Face `manifest.json`) on every launch.

## Download

Download the latest Windows installer from **[GitHub Releases](https://github.com/natekk8/frameai/releases/latest)**.

## Local Development

```powershell
cd app
npm install
npm run tauri dev
```

Build the signed Windows installer:

```powershell
cd app
npm run tauri build
```
