<p align="center">
  <img src="./docs/assets/banner.svg" alt="Ditto — Coding Agent 专用影子浏览器" width="880" />
</p>

<p align="center">
  <strong>给 Coding Agent 专用的影子浏览器 —— 继承你 Chrome 的真实登录态，永不抢窗口焦点，原生支持多 Agent 并发（本机与远程开发机通用）。</strong>
</p>

<p align="center">
  <a href="./README.md">English</a> · <a href="./README.zh-CN.md"><strong>简体中文</strong></a>
</p>

<p align="center">
  <a href="https://github.com/zonghow/ditto/actions/workflows/ci.yml"><img src="https://github.com/zonghow/ditto/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <img src="https://img.shields.io/badge/Node.js-%3E%3D22-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js >= 22" />
  <img src="https://img.shields.io/badge/Chrome-MV3%20扩展-4285F4?style=flat-square&logo=googlechrome&logoColor=white" alt="Chrome MV3 Extension" />
  <img src="https://img.shields.io/badge/构建-零构建步骤-6b95ff?style=flat-square" alt="零构建步骤" />
  <img src="https://img.shields.io/badge/Playwright%20%2B%20rrweb%20%2B%20CDP-实时控制台-0a0b0e?style=flat-square" alt="Playwright + rrweb + CDP" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-34d399?style=flat-square" alt="MIT License" /></a>
</p>

---

## 为什么做 Ditto？

无论你是在 **Mac / Linux 本机** 还是在 **远程无桌面 Linux 开发机** 上使用 Coding Agent（**Claude Code**、**Codex**、**OpenCode**、**Cursor** 等），只要涉及操作网页，现有方案都存在明显的割裂：

- **用插件 / CDP 直接挂载日常主力 Chrome 会严重干扰工作** —— 截图和切页频繁抢占系统窗口焦点、顶部挂着刺眼的黄色调试横幅（改变视口高度且会挤掉你打开的 F12 DevTools）、后台标签页被节流卡死，多开几个 Agent 更是互相抢 Tab 串台（且 Chrome 136+ 已禁止对默认用户目录开启 `--remote-debugging-port`）。
- **纯无头浏览器（`playwright-cli` 等）或 IDE 内置 Webview 没有你的登录态** —— 遇到企业 SSO、内网后台、二次验证（2FA）寸步难行；纯无头模式在 Agent 卡住或遇到验证码时更是黑盒，无法顺手可视化接管。

**Ditto** 把「你日常用的 Chrome」和「Agent 专用的后台无头 Chromium」彻底解耦：在本机免 Docker 后台（或远程 Linux Docker）运行一个完全独立的**影子 Chromium**，通过轻量 MV3 扩展静默桥接登录态（支持自定义「排除站点」黑名单），为并发的多 Agent 提供独立 `--tab` 隔离的 `ditto` CLI 与 Skill，并自带类 Chrome 体验的 Web 实时观测控制台（轻量 `rrweb` DOM 回放 + 全局 CDP 画面直连），随时在普通标签页里查看进度或 0ms 接管操作。

| 能力对比 | **Ditto（影子浏览器）** | 插件直挂主力 Chrome (`BrowserMCP` / `--extension`) | 普通无头 Playwright / CLI | IDE 内置浏览器 Webview |
| --- | :---: | :---: | :---: | :---: |
| 复用日常 Chrome 真实登录态 | **支持（持久化 + 支持排除站点）** | 支持 | 需手动导 `auth.json`，易过期 | 需重新登录，无密码插件 |
| 不抢窗口焦点、无顶部调试黄条、不挤占 F12 | **支持** | 不支持（抢焦点 + 调试黄条） | 支持 | 支持 |
| 多 Agent 并发标签页隔离（`--tab` + 总览墙） | **支持** | 同窗口容易冲突串台 | 需自行管理进程 | 绑定单一 IDE 窗口 |
| 实时可视化观测 & 验证码 / 2FA 随时人工接管 | **支持（`rrweb` + CDP 画面直连）** | 直接在当前窗口操作 | 黑盒（仅靠截图） | 仅限该 IDE 内 |
| 同时支持 **本机免 Docker** 与 **远程开发机（离线可用）** | **支持** | 仅限本机且 Chrome 需常开 | 支持 | 仅限本机单软件 |

---

## 系统架构

```mermaid
flowchart LR
  subgraph Daily["日常使用的 Chrome"]
    EXT["Ditto MV3 扩展\n会话桥接 · 支持排除站点过滤"]
    WEB["Web 观测控制台（127.0.0.1:3217 或 devbox:3217）\nrrweb 实时回放 · 全局 CDP 画面直连\n0ms 乐观交互 · 多 Agent 标签总览墙"]
  end

  subgraph Runtime["本机后台守护进程（免 Docker） 或  远程 Linux（Docker）"]
    SRV["Ditto 服务（Node 22 ESM · :3217）\nHTTP/WS 枢纽 · 私有资源缓存 · 会话存储"]
    CHR["独立无头 Chromium（专属隔离 Profile）\n不受企业 Chrome 策略限制 · 禁用后台节流"]
    AGT["并发 Coding Agents（Claude Code / Codex / OpenCode）\nditto CLI（仅限本机 127.0.0.1）· Playwright MCP"]
  end

  EXT -- "增量 Cookie + Storage\n（本地过滤排除域名）" --> SRV
  WEB <-- "实时 rrweb DOM / 二进制直连帧\n与控制指令（WebSocket）" --> SRV
  AGT -- "ditto open/snapshot/click/...\n（--tab 多会话并发隔离）" --> SRV
  SRV <-- "Playwright + CDP" --> CHR
```

---

## 核心特性

- **零打扰的独立影子 Chromium（本机 & 远端同构）**
  - 默认运行独立的 Playwright 无头 `Chromium`（关闭后台标签页节流与休眠），彻底告别窗口抢焦点、调试黄条、Chrome 136+ 默认目录封锁以及办公电脑针对正式版 Chrome 的企业 MDM 策略干扰。
  - 服务重启自动按序恢复已打开的标签页（`tabs.json`）；本机跑 `127.0.0.1:3217` 可零延迟直连本地 `localhost:3000` 开发服，远程开发机跑则支持主力电脑合盖离线后继续工作。
- **无感会话桥接 + 本地「排除站点」黑名单**
  - 零构建 Chrome MV3 扩展基于 SHA-256 指纹做增量会话同步，完整保留 `HttpOnly`、`Secure`、`SameSite`、过期时间、host-only 边界与分区键。
  - 插件弹窗底部内置折叠式 **「排除站点」** 黑名单（如 `alipay.com`、`*.bank.com`，自动匹配子域名），在浏览器本地采集阶段直接过滤；开启 `config.json` 统一 Token 鉴权后，本机配对浏览器访问观测页自动免输密码登录。
- **多 Agent 并发安全的 `ditto` CLI & Skill**
  - 零依赖命令行工具 `~/.local/bin/ditto` 与开箱即用的 `skills/ditto/SKILL.md`（自动软链至 Claude Code / Codex / OpenCode）。
  - 自动识别调用方进程树归属会话 + `--tab <shortId>` 隔离，多个 Agent 同时跑前端回归、查文档、看监控互不串台；任务结束后默认保留标签页方便你在观测页接着查看。
  - 支持 Shadow DOM 与同源 iframe 快照（`@e1`、`@e2` 引用）、点击、输入、下拉选择、滚动、文件上传、原生弹窗、内置控制台/网络诊断、JS 执行与截图。
- **低延迟类 Chrome Web 观测控制台**
  - 横向/竖向标签栏（带活跃 Agent 颜色标识与锁定跟随）、左上角一键切换全屏「全部标签页总览墙」、内置 DevTools Console（支持交互式 JS REPL）与 Network 面板。
  - `rrweb` 模式支持 0ms 乐观滚动、三击选段 / 鼠标拖拽框选、`CSS.highlights` 清晰选区渲染与 `Cmd/Ctrl+C` 直出本机剪贴板；右侧抽屉一键开启**全局画面直连**（支持流畅 / 均衡 / 高清 / 无损 PNG 与 **Retina 2x** 高分屏推流），轻松应对跨域登录框与滑块验证码。
- **安全边界内置**
  - `rrweb` 回放 iframe 严格锁定 `sandbox="allow-same-origin"`（绝不启用 `allow-scripts`）、服务端剥离脚本并注入严格 CSP、密码脱敏、`[data-ditto-private]` 遮罩、免鉴权模式下 `/api/agent/*` 仅限本机 `127.0.0.1` 调用。详见 [SECURITY.md](./SECURITY.md)。

---

## 3 步快速上手

### 第 1 步：在日常 Chrome 加载扩展

1. 打开 Chrome 的 `chrome://extensions/`。
2. 开启右上角「**开发者模式**」→ 点击「**加载已解压的扩展程序**」→ 选择本仓库下的 **`extension/`** 目录（零构建）。

### 第 2 步：启动 Ditto 服务（本机免 Docker 或 远程 Docker）

#### 场景一：本机使用（macOS / Linux —— 免 Docker，推荐本机开发）

只需本机装有 **Node.js >= 22**。可以直接发给你的本地 Coding Agent 一句话完成安装启动：

```text
请将 https://github.com/zonghow/ditto.git 克隆到 ~/ditto（若已存在则直接进入），按照 INSTALL.md 的模式 A 在本机免 Docker 后台启动 Ditto、安装 ditto CLI 与浏览器 Skill，验证 /health 就绪后告诉我本机观测页地址。
```

或者手动在终端执行两行命令：

```bash
git clone https://github.com/zonghow/ditto.git && cd ditto
sh scripts/local-up.sh         # 自动安装依赖与独立 Chromium，后台常驻监听 127.0.0.1:3217
sh scripts/install-skill.sh    # 安装 ~/.local/bin/ditto 并自动关联 Claude / Codex / OpenCode Skill
ditto status
```

#### 场景二：远程 Linux 开发机部署（Docker）

把下面这句话发给运行在远程开发机上的 **Claude Code / Codex / OpenCode**：

```text
请先将 https://github.com/zonghow/ditto.git 克隆到 ~/ditto（若已存在则直接进入），然后按照其中的 INSTALL.md（模式 B）通过 Docker 部署 Ditto 服务、安装 ditto CLI 与浏览器 Skill，验证 /health 就绪后把连接地址发给我。
```

或手动执行：

```bash
git clone https://github.com/zonghow/ditto.git && cd ditto
sh scripts/docker-up.sh        # 构建并后台启动 ditto-browser 容器（监听 3217）
sh scripts/install-skill.sh
ditto status
```

> 如需配置 `~/.local/share/ditto/config.json` 统一访问 Token、国内软件源镜像加速、SSH 隧道模式、旧版 Docker 18 兼容、Playwright MCP 或 CookieCloud，请查看 [docs/deployment.md](./docs/deployment.md)。

### 第 3 步：插件连接

1. 点击 Chrome 工具栏的 **Ditto** 图标，填入 `http://127.0.0.1:3217`（本机）或 `http://<开发机IP>:3217`（远程开发机），点击「**连接**」。
2. *（可选）* 点开弹窗底部折叠的「**排除站点**」，填入不想同步的个人域名（如 `alipay.com`）。
3. 随时点击右上角「**观测页 ↗**」，在普通浏览器标签页中实时查看所有 Agent 的操作或随时接手。

---

## `ditto` CLI 常用命令

本地开发工具可使用[可选的同机 Cookie 命令](docs/deployment.md#6-local-cookie-access)复用浏览器登录态。

完整 Agent 规范见 [skills/ditto/SKILL.md](./skills/ditto/SKILL.md)。

```bash
# 打开当前会话专属标签页，返回 shortId（如 e28c2282）
ditto open "https://example.com"

# 查看页面结构与交互操作（多 Agent 并发始终携带 --tab <shortId>）
ditto snapshot --tab e28c2282             # 提取文本与元素引用（@e1/@e2，支持 Shadow DOM / 同源 iframe）
ditto click @e1 --tab e28c2282            # 按引用或 Playwright 选择器点击
ditto fill @e2 "文本内容" --tab e28c2282  # 填写输入框
ditto select @e3 "opt" --tab e28c2282     # 选择下拉选项
ditto press Enter --tab e28c2282          # 发送键盘按键
ditto scroll down --tab e28c2282          # 滚动页面或指定容器（--target）
ditto upload @e4 /path/file.png --tab e28c2282
ditto wait --text "完成" --tab e28c2282   # 等待元素 / 文本 / URL / --networkidle

# 排障与弹窗处理（任务结束默认保留标签页，方便用户在观测页继续查看）
ditto dialog accept --tab e28c2282        # 处理原生 alert / confirm / prompt 弹窗
ditto console --tab e28c2282              # 查看控制台日志与未捕获异常
ditto network --tab e28c2282              # 查看失败请求（加 --all 查看全部）
ditto eval "document.title" --tab e28c2282
ditto sync --tab e28c2282                 # 刷新当前站点登录态并重新加载
ditto screenshot /tmp/page.png --tab e28c2282
# ditto close --tab e28c2282              # 仅在用户要求关闭或清理临时中转页时调用
```

---

## 项目结构

```text
Ditto/
├── src/                  # Node.js 22 ESM 服务端（Express + ws + Playwright + CDP）
│   ├── main.js           # 服务入口与优雅退出
│   ├── app.js            # HTTP 路由、静态资源 ETag 缓存与中间件
│   ├── ws-hub.js         # 观测页与扩展 WebSocket 枢纽、二进制直连帧分发
│   ├── browser*.js       # 持久化 Chromium 生命周期、CDP 操控、按需录制与标签恢复
│   ├── recorder*.js      # 页面注入 rrweb 2.2 录制器与严格 DOM 净化器
│   ├── screencast.js     # CDP Page.startScreencast（清晰度预设、Retina 2x、帧去重）
│   ├── import-snapshot.js# SHA-256 指纹增量 Cookie / Storage 导入器
│   └── routes/           # /api/agent/*（本机回环保护）与 /api/sync/* 路由
├── public/               # 零构建浏览器 ESM 观测控制台（标签栏、总览墙、回放器、内置 DevTools）
├── extension/            # Chrome MV3 扩展（会话桥接 + 本地排除站点过滤）
├── scripts/              # `ditto` CLI、`local-up.sh` 免 Docker 守护脚本、Docker 与 SSH 部署脚本
├── skills/ditto/         # 开箱即用的 Coding Agent SKILL.md
├── deploy/               # 旧版 Docker 18 兼容 Dockerfile、安装脚本与 seccomp 配置
├── docs/                 # 部署运维文档与视觉资源
├── site/                 # 零构建静态官网（GitHub Pages 部署）
└── test/                 # 单元测试 + 真实 Chromium / 附着模式 / MV3 扩展端到端集成测试
```

---

## 本地开发与测试

需要 **Node.js 22+**。

```bash
npm ci --ignore-scripts
npx playwright install chromium

npm test                  # 单元、配置、同步与 CLI 测试
npm run test:integration  # 真实 Chromium + Web 控制台 + rrweb + 画面直连全链路集成测试
npm run test:attach       # 附着伴随进程模式集成测试
npm run test:extension    # Chrome MV3 扩展侧载、统一 Token 与排除站点过滤集成测试
npm start                 # 前台启动服务（http://127.0.0.1:3217）
```

更多细节请参阅 [CONTRIBUTING.md](./CONTRIBUTING.md)（贡献指南）、[docs/deployment.md](./docs/deployment.md)（进阶部署与环境变量）与 [SECURITY.md](./SECURITY.md)（安全模型）。

---

## 致谢

本项目基于 [Playwright](https://playwright.dev/)、[Playwright MCP](https://github.com/microsoft/playwright-mcp) 与 [rrweb](https://www.rrweb.io/) 构建，同步兼容协议参考了 [CookieCloud](https://github.com/easychen/CookieCloud)。

## 开源协议

[MIT](./LICENSE) © 2026 zonghow
