<p align="center">
  <img src="./docs/assets/banner.svg" alt="Ditto — The Shadow Browser for Coding Agents" width="880" />
</p>

<p align="center">
  <strong>The shadow browser for coding agents — real Chrome login state, zero focus stealing, multi-agent ready (Local &amp; Remote).</strong>
</p>

<p align="center">
  <a href="./README.md"><strong>English</strong></a> · <a href="./README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <a href="https://github.com/zonghow/ditto/actions/workflows/ci.yml"><img src="https://github.com/zonghow/ditto/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <img src="https://img.shields.io/badge/Node.js-%3E%3D22-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js >= 22" />
  <img src="https://img.shields.io/badge/Chrome-MV3%20Extension-4285F4?style=flat-square&logo=googlechrome&logoColor=white" alt="Chrome MV3 Extension" />
  <img src="https://img.shields.io/badge/Build-Zero%20Build%20Step-6b95ff?style=flat-square" alt="Zero Build Step" />
  <img src="https://img.shields.io/badge/Playwright%20%2B%20rrweb%20%2B%20CDP-Live%20Console-0a0b0e?style=flat-square" alt="Playwright + rrweb + CDP" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-34d399?style=flat-square" alt="MIT License" /></a>
</p>

---

## Why Ditto?

Whether you run coding agents (**Claude Code**, **Codex**, **OpenCode**, **Cursor**, etc.) **locally on your Mac/Linux laptop** or **remotely on a headless Linux devbox**, existing browser setups force a painful trade-off:

- **Attaching MCP / extensions to your daily Chrome disrupts your work** — it steals OS window focus while you type, flashes yellow debugger banners (which shift layout and kick out your open DevTools), throttles background tabs, and causes tab collisions when multiple agents run in parallel. (And Chrome 136+ outright blocks `--remote-debugging-port` on default user profiles.)
- **Isolated headless browsers & built-in IDE webviews start logged out** — they lack your SSO cookies, internal dashboard sessions, and 2FA state, and headless CLIs offer no live UI when an agent hits a CAPTCHA or needs a quick human handoff.

**Ditto** decouples your daily Chrome from a dedicated, agent-owned **shadow Chromium** running silently in the background (natively on your local machine without Docker, or via Docker on a remote Linux host). A lightweight MV3 extension bridges your active sessions (with optional excluded-domain filtering), a zero-dependency `ditto` CLI & Skill gives every concurrent agent its own isolated tab (`--tab`), and an instant Chrome-like Web Console (`rrweb` live DOM replay + global CDP screencast) lets you watch or take over anytime in a normal browser tab.

| Capability | **Ditto (Shadow Browser)** | Attach to Daily Chrome (`BrowserMCP` / `--extension`) | Plain Headless Playwright / CLI | Built-in IDE Webview |
| --- | :---: | :---: | :---: | :---: |
| Reuses your real Chrome login state | **Yes (persistent + domain exclusions)** | Yes | Manual `auth.json` export | Manual re-login |
| Never steals window focus or shows debugger banners | **Yes** | No (focus steal + yellow infobar) | Yes | Yes |
| Multi-agent concurrent tab isolation (`--tab` + overview) | **Yes** | Collides in active window | Manual process management | Single IDE bound |
| Live visual console & 0ms human handoff (2FA / CAPTCHA) | **Yes (`rrweb` + CDP Screencast)** | In your active window | Blind (screenshots only) | Inside that IDE only |
| Works both **Locally (no Docker)** & **Remote Devbox (offline-safe)** | **Yes** | Local awake Chrome only | Yes | Local IDE only |

---

## Architecture

```mermaid
flowchart LR
  subgraph Daily["Your Daily Chrome"]
    EXT["Ditto MV3 Extension\nSession Bridge · Excluded Domains"]
    WEB["Web Console (127.0.0.1:3217 or devbox:3217)\nrrweb Live Replay · Global CDP Screencast\n0ms Optimistic UI · Multi-Agent Tab Overview"]
  end

  subgraph Runtime["Local Background Daemon (No Docker) OR Remote Linux Docker"]
    SRV["Ditto Server (Node 22 ESM · :3217)\nHTTP/WS Hub · Asset Cache · Sync Store"]
    CHR["Dedicated Headless Chromium (Isolated Profile)\nNo Enterprise Chrome Policy Lock · Anti-Throttling"]
    AGT["Parallel Coding Agents (Claude Code / Codex / OpenCode)\nditto CLI (127.0.0.1) · Playwright MCP"]
  end

  EXT -- "Delta Cookies + Storage\n(Filtered by Excluded Domains)" --> SRV
  WEB <-- "Live rrweb DOM / Binary Screencast\n& Interactive Control (WS)" --> SRV
  AGT -- "ditto open/snapshot/click/...\n(--tab per-agent isolation)" --> SRV
  SRV <-- "Playwright + CDP" --> CHR
```

---

## Highlights

- **Zero-Disruption Shadow Browser (Local & Remote)**
  - Runs an isolated, dedicated headless Chromium (`Chrome for Testing` via Playwright) with background-throttling disabled — completely immune to OS window focus stealing, debugger banners, Chrome 136+ default-profile restrictions, and corporate Chrome MDM policies.
  - Persists open tabs across service restarts (`tabs.json`) and works identically on `http://127.0.0.1:3217` (local Mac/Linux, instant `localhost:3000` access) or `http://<devbox-ip>:3217` (remote Linux VM, keeps working even after your laptop sleeps).
- **Seamless Session Bridge with Domain Exclusions**
  - Connects from your daily Chrome via a zero-build MV3 extension with SHA-256 delta deduplication, preserving `HttpOnly`, `Secure`, `SameSite`, expiry, host-only boundaries, and partition keys.
  - Includes a collapsible **Excluded Sites** (`排除站点`) blacklist (`alipay.com`, `*.bank.com`, etc.) filtered locally inside the extension before anything leaves your browser, plus automatic zero-prompt viewer login when unified token auth (`config.json`) is enabled.
- **Multi-Agent Safe `ditto` CLI & Skill**
  - Zero-dependency CLI (`~/.local/bin/ditto`) and pre-packaged `SKILL.md` (auto-linked for Claude Code, Codex, and OpenCode).
  - Automatic caller process-tree session detection + `--tab <shortId>` isolation so 5 parallel agents can browse, test, and debug simultaneously without stepping on each other.
  - Full Shadow DOM & same-origin iframe snapshots (`@e1`, `@e2` refs), clicks, fills, selects, scroll, file upload, native dialogs, built-in console/network diagnostics, JS eval, and screenshots.
- **Chrome-Like Live Web Console**
  - Horizontal/vertical tab strip with per-agent color badges, one-click full-screen **Tab Overview Wall**, built-in DevTools Console (with interactive JS REPL) & Network inspector, and `0ms` optimistic scrolling, triple-click/drag text selection, and `Cmd/Ctrl+C` local clipboard copy.
  - **Global Direct Screencast** switch (with Smooth / Balanced / High / Lossless PNG + **Retina 2x** presets and frame deduplication) for cross-origin SSO iframes, Canvas charts, and slider CAPTCHAs.
- **Security by Design**
  - Inert `rrweb` replay sandbox (`sandbox="allow-same-origin"`, **never** `allow-scripts`), server-side script stripping, strict CSP, password masking, `[data-ditto-private]` redaction, and loopback-only `/api/agent/*` protection. See [SECURITY.md](./SECURITY.md).

---

## Quick Start (3 Steps)

### Step 1 — Load the Chrome Extension

1. Open `chrome://extensions/` in your daily Chrome.
2. Enable **Developer mode** (top right) → click **Load unpacked** → select the **`extension/`** directory from this repo (zero build step).

### Step 2 — Start Ditto (Local No-Docker or Remote Docker)

#### Mode A: Local Machine (macOS / Linux — No Docker Required)

Requires **Node.js >= 22**. Either ask your local Coding Agent:

```text
Clone https://github.com/zonghow/ditto.git to ~/ditto (if not already cloned), follow ~/ditto/INSTALL.md (Mode A) to start Ditto natively in the background without Docker, install the ditto CLI and skill, verify /health, and reply with the local console URL.
```

Or run two commands in your terminal:

```bash
git clone https://github.com/zonghow/ditto.git && cd ditto
sh scripts/local-up.sh         # Auto-installs deps & dedicated Chromium, starts daemon on 127.0.0.1:3217
sh scripts/install-skill.sh    # Installs ~/.local/bin/ditto & links Skill for Claude / Codex / OpenCode
ditto status
```

#### Mode B: Remote Linux Devbox / VM (Docker)

Either send this prompt to your remote Coding Agent:

```text
Clone https://github.com/zonghow/ditto.git to ~/ditto (if not already cloned), follow ~/ditto/INSTALL.md (Mode B) to start Ditto via Docker, install the ditto CLI and skill, verify /health, and reply with the reachable http://<host-ip>:3217 URL.
```

Or run manually:

```bash
git clone https://github.com/zonghow/ditto.git && cd ditto
sh scripts/docker-up.sh        # Builds & starts ditto-browser container on :3217
sh scripts/install-skill.sh
ditto status
```

> For unified token auth (`~/.local/share/ditto/config.json`), custom mirrors, SSH-tunnel mode, legacy Docker 18, Playwright MCP, or CookieCloud setup, see [docs/deployment.md](./docs/deployment.md).

### Step 3 — Pair the Extension

1. Click the **Ditto** icon in Chrome, enter `http://127.0.0.1:3217` (local) or `http://<host-ip>:3217` (remote), and click **Connect** (`连接`).
2. *(Optional)* Expand **Excluded Sites** (`排除站点`) at the bottom of the popup to exclude sensitive personal domains.
3. Click **Open Console ↗** (`观测页 ↗`) anytime to watch your agents live or step in directly.

---

## `ditto` CLI Cheat Sheet

Local development tools can use [optional local cookie access](docs/deployment.md#6-local-cookie-access).

Full agent workflow specification: [skills/ditto/SKILL.md](./skills/ditto/SKILL.md).

```bash
# Open an isolated tab for this agent session
ditto open "https://example.com"          # -> returns shortId, e.g. e28c2282

# Inspect & interact (pass --tab <shortId> for multi-agent concurrency safety)
ditto snapshot --tab e28c2282             # Text + interactive refs (@e1, @e2...) incl. Shadow DOM & iframes
ditto click @e1 --tab e28c2282            # Click by ref or Playwright selector
ditto fill @e2 "hello" --tab e28c2282     # Fill input / textarea
ditto select @e3 "opt" --tab e28c2282     # Select dropdown option
ditto press Enter --tab e28c2282          # Dispatch keyboard key
ditto scroll down --tab e28c2282          # Scroll page or specific container (--target)
ditto upload @e4 /path/file.png --tab e28c2282
ditto wait --text "Done" --tab e28c2282   # Wait for selector / text / URL / --networkidle

# Debug & handle dialogs (leave tabs open by default so users can inspect/continue in the console)
ditto dialog accept --tab e28c2282        # Accept / dismiss alert, confirm, prompt
ditto console --tab e28c2282              # Recent console logs & uncaught page errors
ditto network --tab e28c2282              # Failed HTTP requests (--all for every request)
ditto eval "document.title" --tab e28c2282
ditto sync --tab e28c2282                 # Refresh login state from Chrome extension & reload
ditto screenshot /tmp/page.png --tab e28c2282
# ditto close --tab e28c2282              # Only close when explicitly asked or cleaning up temp tabs
```

---

## Project Structure

```text
Ditto/
├── src/                  # Node.js 22 ESM server (Express + ws + Playwright + CDP)
│   ├── main.js           # Entry point & graceful shutdown
│   ├── app.js            # HTTP routes, static ETag caching & middleware
│   ├── ws-hub.js         # Live viewer & extension WebSocket hubs, binary screencast
│   ├── browser*.js       # Persistent Chromium, CDP control, watch-aware recording, tabs
│   ├── recorder*.js      # Page-injected rrweb 2.2 recorder & strict DOM sanitizer
│   ├── screencast.js     # CDP Page.startScreencast (presets, Retina 2x, frame dedupe)
│   ├── import-snapshot.js# SHA-256 delta Cookie & Storage importer
│   └── routes/           # /api/agent/* (loopback-guarded) & /api/sync/* routes
├── public/               # Zero-build browser ESM Web Console (tabs, overview, replay, DevTools)
├── extension/            # Chrome MV3 extension (session bridge + excluded-domain filter)
├── scripts/              # `ditto` CLI, `local-up.sh` (no-Docker daemon), Docker & SSH helpers
├── skills/ditto/         # Ready-to-install Coding Agent SKILL.md
├── deploy/               # Legacy Docker 18 Dockerfile, installer & seccomp profile
├── docs/                 # Deployment guide & visual assets
├── site/                 # Official zero-build website (GitHub Pages)
└── test/                 # Unit tests + real Chromium, attach & MV3 extension integration suites
```

---

## Development & Verification

Requires **Node.js 22+**.

```bash
npm ci --ignore-scripts
npx playwright install chromium

npm test                  # Unit, config, sync & CLI test suite
npm run test:integration  # Real Chromium + Web Console + rrweb + Screencast integration suite
npm run test:attach       # Companion CDP-attach integration test
npm run test:extension    # Chrome MV3 extension sideload, token & exclusion filter integration test
npm start                 # Run server in foreground (http://127.0.0.1:3217)
```

See [CONTRIBUTING.md](./CONTRIBUTING.md), [docs/deployment.md](./docs/deployment.md), and [SECURITY.md](./SECURITY.md) for details.

---

## Acknowledgements

Built on [Playwright](https://playwright.dev/), [Playwright MCP](https://github.com/microsoft/playwright-mcp), and [rrweb](https://www.rrweb.io/), with optional sync protocol compatibility inspired by [CookieCloud](https://github.com/easychen/CookieCloud).

## License

[MIT](./LICENSE) © 2026 zonghow
