# Ditto AI 部署与配置指南（供 Coding Agent 执行 · 本机与远程开发机通用）

本文档专供 Coding Agent（Claude Code / Codex / OpenCode / Cursor 等）阅读并自动执行。
支持两种运行形态：
- **模式 A（本机免 Docker 部署，macOS / Linux）**：无需 Docker Desktop，自动准备独立无头 Playwright Chromium 并在本机后台常驻（默认仅监听 `127.0.0.1:3217`）。
- **模式 B（远程 Linux 开发机 Docker 部署）**：在无桌面 Linux 服务器/开发机上通过 Docker 容器运行（默认监听 `:3217`）。

---

## 1. 获取项目代码

如果当前不在 Ditto 仓库目录内，先将仓库克隆到 `~/ditto`（已有目录则进入）：

```bash
cd ~
if [ ! -d "$HOME/ditto/.git" ]; then
  git clone https://github.com/zonghow/ditto.git "$HOME/ditto"
fi
cd "$HOME/ditto"
```

*(如果你已经在仓库根目录内，保持在当前仓库目录执行后续步骤即可。)*

---

## 2. 启动 Ditto 服务（按当前环境二选一）

### 模式 A：本机免 Docker 启动（macOS，或无 Docker / 用户希望本机运行时优先使用）

要求本机安装有 **Node.js >= 22**。直接运行一键后台启动脚本（自动安装依赖、按需下载独立 Playwright Chromium 并在后台守护运行）：

```bash
sh scripts/local-up.sh
```

> - 若默认端口 `3217` 已被占用，可指定 `DITTO_PORT=3218 sh scripts/local-up.sh`。
> - 日常运维命令：`sh scripts/local-up.sh status` / `restart` / `down` / `logs`。

### 模式 B：远程 Linux 开发机 Docker 启动

在装有 Docker 的远程 Linux 开发机上运行：

```bash
sh scripts/docker-up.sh
```

> - 若首次拉取海外 Debian / npm 源较慢，可传入镜像源加速：
>   ```bash
>   DITTO_APT_MIRROR=http://mirrors.tuna.tsinghua.edu.cn \
>   DITTO_NPM_REGISTRY=https://registry.npmmirror.com \
>   sh scripts/docker-up.sh
>   ```

---

## 3. 验证服务与 Chromium 就绪

轮询本地健康检查接口，确认 `ok: true` 且 `browserReady: true`：

```bash
for i in $(seq 1 30); do
  if curl -fsS "http://127.0.0.1:${DITTO_PORT:-3217}/health" | grep -q '"browserReady":true'; then
    curl -fsS "http://127.0.0.1:${DITTO_PORT:-3217}/health"
    echo ""
    break
  fi
  sleep 1
done
```

如果 30 秒后仍未就绪：
- 模式 A 运行 `sh scripts/local-up.sh logs` 排查；
- 模式 B 运行 `docker logs --tail 50 ditto-browser` 排查。

---

## 4. 安装 `ditto` CLI 与 Agent Skill

在仓库根目录执行安装脚本，将零依赖 CLI 安装到 `~/.local/bin/ditto`，并将浏览器操作 Skill 安装到 `~/.agents/skills/ditto`（同时自动软链至 `~/.claude/skills/ditto`、`~/.codex/skills/ditto` 与 `~/.config/opencode/skills/ditto`）：

```bash
sh scripts/install-skill.sh
```

验证 CLI 可正常通信：

```bash
export PATH="$HOME/.local/bin:$PATH"
ditto status
```

*(若 `echo "$PATH"` 中尚未包含 `~/.local/bin`，请顺手确保用户的 `~/.zshrc` 或 `~/.bashrc` 中包含 `export PATH="$HOME/.local/bin:$PATH"`。)*

---

## 5. 回复用户连接地址

- **如果是本机部署（模式 A）**：连接地址直接为 `http://127.0.0.1:${DITTO_PORT:-3217}`。
- **如果是远程 Linux 开发机（模式 B）**：探测可供用户电脑直连的网卡 IP（排除 `127.0.0.1` 与 `172.17.x.x` Docker 网桥地址）：

```bash
python3 - <<'PY'
import socket, subprocess
ip = ""
try:
    out = subprocess.check_output(["ip", "-4", "route", "get", "1.1.1.1"], text=True)
    parts = out.split()
    if "src" in parts:
        ip = parts[parts.index("src") + 1]
except Exception:
    pass
if not ip:
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
    finally:
        s.close()
print(ip)
PY
```

部署与验证全部通过后，请将以下信息清晰回复给用户：

1. **Ditto 服务与观测控制台地址**：`http://127.0.0.1:3217`（本机）或 `http://<开发机IP>:3217`（远程开发机）
2. **下一步操作提示**：
   - 在日常 Chrome 打开 `chrome://extensions/` → 开启「开发者模式」→「加载已解压的扩展程序」选择本项目的 `extension/` 目录（如尚未安装）；
   - 点击浏览器工具栏的 **Ditto** 插件图标，填入上述地址并点击「**连接**」（如需排除部分私人站点，可在插件底部的「排除站点」中配置域名）；
   - 随时可点击插件右上角「**观测页 ↗**」（或直接在浏览器访问该地址）实时查看多个 Agent 的标签页动态或随时接管操作。
