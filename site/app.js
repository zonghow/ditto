const I18N = {
  en: {
    title: 'Ditto — The Shadow Browser for Coding Agents',
    'nav.scenarios': 'Use Cases',
    'nav.topology': 'Deploy',
    'nav.features': 'Features',
    'nav.install': 'Quick Start',
    'nav.compare': 'Compare',
    'nav.faq': 'FAQ',
    'nav.cta': 'Get Started',

    'hero.badge': 'New',
    'hero.announce': 'Works on your local laptop and on remote SSH devboxes',
    'hero.title': 'The shadow browser for coding agents.',
    'hero.lede': 'Real Chrome sessions in a dedicated background browser. Zero focus stealing, isolated agent tabs, instant live takeover.',
    'hero.primaryCta': 'Quick Start',
    'hero.secondaryCta': 'View on GitHub',

    'installBox.label': 'Paste into your coding agent',
    'installBox.copy': 'Copy Prompt',
    'installBox.copied': 'Copied ✓',
    'installBox.cmdAgent': 'Clone https://github.com/zonghow/ditto.git to ~/ditto, follow ~/ditto/INSTALL.md to start Ditto, install the CLI & Skill, and send me the console URL.',
    'installBox.noteAgent': 'Works locally or over SSH · Claude Code, Codex, OpenCode & Cursor.',

    'stage.pillParallel': 'Parallel agents',
    'stage.pillOverview': 'Overview wall',
    'stage.pillBridge': 'Silent sync',
    'stage.pillTakeover': '0ms takeover',
    'stage.pillDevtools': 'DevTools & CLI',

    'agents.caption': 'Works with your agents out of the box',

    'uc.eyebrow': 'Use Cases',
    'uc.title': 'Built for how you actually work with agents.',
    'uc.lede': 'Whether you build UIs locally, query internal SSO portals, or run overnight swarms on a remote server.',
    'uc.c1Tag': 'Local Full-Stack',
    'uc.c1Title': 'Self-verifying UI & E2E loop',
    'uc.c1Desc': 'Let your agent edit code, test live on localhost:3000, inspect Console & Network errors, and fix bugs without stealing your window focus.',
    'uc.c2Tag': 'Corporate SSO',
    'uc.c2Title': 'Internal docs, tickets & dashboards',
    'uc.c2Desc': 'No API tokens to scrape. Agents read specs, check Grafana/Sentry metrics, and update internal portals using your real Chrome sessions.',
    'uc.c3Tag': 'Remote SSH',
    'uc.c3Title': 'Logged-in browser on headless servers',
    'uc.c3Desc': 'Give remote Linux devboxes an authenticated browser without VNC lag. Close your laptop lid and let remote agents keep working overnight.',
    'uc.c4Tag': 'Parallel Swarms',
    'uc.c4Title': '5 agents browsing at once',
    'uc.c4Desc': 'Run multiple Claude Code and Codex worktrees concurrently — each isolated in its own --tab lease and visible on one Overview Wall.',
    'uc.c5Tag': 'Human-in-the-Loop',
    'uc.c5Title': '2FA & CAPTCHA handoff in 2 seconds',
    'uc.c5Desc': 'Pure scripts stall at QR logins and slider CAPTCHAs. Step in live from the console in 0ms, pass the check, and let the agent finish.',
    'uc.c6Tag': 'Bug Triage',
    'uc.c6Title': 'Reproduce & leave the tab open',
    'uc.c6Desc': 'Drop a bug URL into chat — your agent reproduces the click path, captures failed requests, and leaves the live page open for your review.',

    'topo.eyebrow': 'Run Anywhere',
    'topo.title': 'On your laptop, or on a remote devbox.',
    'topo.lede': 'Your daily Chrome stays untouched while agents share an authenticated headless Chromium.',
    'topo.node1Label': 'Your Chrome',
    'topo.node1Title': 'MV3 Bridge + Console',
    'topo.node1Desc': 'Silent session sync with local domain exclusions.',
    'topo.arrow1': 'Delta Sync',
    'topo.arrow1Sub': 'Live Stream',
    'topo.node2Label': 'Ditto (:3217)',
    'topo.node2Title': 'Shadow Chromium',
    'topo.node2Desc': 'Isolated profile, anti-throttling, persistent tabs.',
    'topo.node3Label': 'Coding Agents',
    'topo.node3Title': 'Claude · Codex · OpenCode',
    'topo.node3Desc': 'Concurrent isolated tabs via CLI or MCP.',
    'topo.localTag': 'Local · macOS & Linux',
    'topo.localTitle': 'Background browser on your laptop',
    'topo.localDesc': 'Runs a dedicated headless Chromium in the background, completely isolated from your active Chrome window.',
    'topo.localPt1': 'Hits localhost:3000 dev servers directly',
    'topo.localPt2': 'Zero focus stealing or yellow debugger bars',
    'topo.localPt3': 'Loopback 127.0.0.1 only by default',
    'topo.remoteTag': 'Remote · Linux Devbox',
    'topo.remoteTitle': 'Logged-in browser over SSH',
    'topo.remoteDesc': 'No X11 or VNC lag. Pair once from your laptop and close the lid — remote agents stay logged in overnight.',
    'topo.remotePt1': 'Keeps sessions alive while your laptop sleeps',
    'topo.remotePt2': 'Unified token for 1-click viewer login',
    'topo.remotePt3': 'Works across modern & legacy Linux servers',

    'feat.eyebrow': 'Features',
    'feat.title': 'Agent-first, end to end.',
    'feat.lede': 'Let five agents browse in parallel. Watch or step in from a single tab.',
    'feat.inspectHint': 'Inspect',
    'feat.f0Title': 'Silent Session Bridge',
    'feat.f0Desc': 'Automatic background Cookie & Storage sync with local domain exclusions.',
    'feat.f1Title': 'Multi-Agent Tab Isolation',
    'feat.f1Desc': 'Per-agent --tab leases and color badges so parallel sessions never collide.',
    'feat.f2Title': 'rrweb + Retina 2x Screencast',
    'feat.f2Desc': '<5 KB/s vector DOM replay with text copy, plus Retina 2x streaming for Canvas & iframes.',
    'feat.f3Title': '0ms Human Takeover',
    'feat.f3Desc': 'Step in for 2FA or CAPTCHAs in one click, then hand right back to the agent.',
    'feat.f4Title': 'Zero-Dependency CLI',
    'feat.f4Desc': 'Compact @e1 element refs piercing Shadow DOM and same-origin iframes.',
    'feat.f5Title': 'Built-in DevTools & Network',
    'feat.f5Desc': 'Inspect console errors, failed requests, and evaluate JS from Web or CLI.',

    'steps.eyebrow': 'Quick Start',
    'steps.title': 'Let your agent install it.',
    'steps.lede': 'One prompt sets up the service, CLI, and Skill — locally or on a remote devbox.',
    'steps.s1Title': 'Ask your agent to install',
    'steps.s1Desc': 'Send the install prompt to your local or remote coding agent — it starts Ditto, links the CLI & Skill, and replies with your URL.',
    'steps.s2Title': 'Load Chrome extension',
    'steps.s2Desc': 'Enable Developer Mode in chrome://extensions/ and load the unpacked extension/ folder.',
    'steps.s3Title': 'Paste URL & connect',
    'steps.s3Desc': 'Paste the URL returned by your agent into the popup and click Connect. Open Console ↗ anytime.',

    'cmp.eyebrow': 'Why Ditto',
    'cmp.title': 'Every browser setup for agents has a catch. Except this one.',
    'cmp.lede': 'Attaching to Chrome hijacks focus. Headless Playwright starts logged out. IDE webviews lock you in. Cloud sandboxes upload your cookies to third parties.',
    'cmp.colCap': 'Capability',
    'cmp.colDitto': 'Ditto (Shadow Browser)',
    'cmp.colAttach': 'Attach to Daily Chrome',
    'cmp.colHeadless': 'Headless Playwright / CLI',
    'cmp.colIde': 'IDE Built-in Browser',
    'cmp.colCloud': 'Cloud Browser APIs',

    'cmp.r1Name': 'Real Chrome login state (SSO / Cookies / Storage)',
    'cmp.r1Ditto': '✓ Silent background sync',
    'cmp.r1Attach': 'Shares live profile',
    'cmp.r1Headless': '✕ Manual auth.json',
    'cmp.r1Ide': '✕ Re-login per IDE',
    'cmp.r1Cloud': '✕ Upload cookies to cloud',

    'cmp.r3Name': 'No focus stealing or yellow debugger banner',
    'cmp.r3Ditto': '✓ Isolated background process',
    'cmp.r3Attach': '✕ Steals focus + kicks F12',
    'cmp.r3Headless': '✓ Headless',
    'cmp.r3Ide': '✓ Inside IDE pane',
    'cmp.r3Cloud': '✓ Remote',

    'cmp.r4Name': 'Parallel multi-agent tab isolation',
    'cmp.r4Ditto': '✓ Per-agent --tab + Wall',
    'cmp.r4Attach': '✕ Active tab collisions',
    'cmp.r4Headless': 'Manual multi-process',
    'cmp.r4Ide': '✕ Bound to one IDE',
    'cmp.r4Cloud': 'Billed per session',

    'cmp.r6Name': 'Live console & 0ms 2FA / CAPTCHA takeover',
    'cmp.r6Ditto': '✓ <5 KB/s DOM + Retina 2x',
    'cmp.r6Attach': 'Interrupts active window',
    'cmp.r6Headless': '✕ Blind (screenshots only)',
    'cmp.r6Ide': 'Inside that IDE only',
    'cmp.r6Cloud': 'High-latency remote video',

    'cmp.r7Name': 'Works across any CLI or IDE coding agent',
    'cmp.r7Ditto': '✓ Claude / Codex / Cursor / MCP',
    'cmp.r7Attach': 'Single-client lockouts',
    'cmp.r7Headless': '✓ Universal',
    'cmp.r7Ide': '✕ Locked to one editor',
    'cmp.r7Cloud': 'Requires API key & SDK',

    'cmp.r9Name': 'Remote SSH devbox & laptop-asleep persistence',
    'cmp.r9Ditto': '✓ Stays logged in overnight',
    'cmp.r9Attach': '✕ Needs awake local Chrome',
    'cmp.r9Headless': 'Runs remotely, logged out',
    'cmp.r9Ide': '✕ Desktop app only',
    'cmp.r9Cloud': '✓ Cloud hosted',

    'cmp.r11Name': 'Data sovereignty & cost',
    'cmp.r11Ditto': '✓ 100% self-hosted · Free MIT',
    'cmp.r11Attach': '✓ Local · Free',
    'cmp.r11Headless': '✓ Local · Free OSS',
    'cmp.r11Ide': 'Tied to IDE subscription',
    'cmp.r11Cloud': '✕ Metered pricing · Cloud data',

    'phil.eyebrow': 'Philosophy',
    'phil.title': 'Private and auditable.',
    'phil.lede': 'Session data belongs on your machine — nowhere else.',
    'phil.p1Title': 'Self-Hosted',
    'phil.p1Desc': 'Direct sync to 127.0.0.1 or your own devbox. Zero cloud relay, zero telemetry.',
    'phil.p2Title': 'Local Blacklist',
    'phil.p2Desc': 'Excluded domains and subdomains are stripped inside Chrome before upload.',
    'phil.p3Title': 'Inert Sandbox',
    'phil.p3Desc': 'Replay runs without allow-scripts, with password masking and strict CSP.',
    'phil.p4Title': 'Loopback Guarded',
    'phil.p4Desc': 'Agent APIs default to 127.0.0.1 only, with unified token auth for remote hosts.',
    'phil.p5Title': 'Zero Build Step',
    'phil.p5Desc': 'Plain Node.js 22 and browser ES modules. Read every line that runs.',
    'phil.p6Title': 'Agent-Agnostic',
    'phil.p6Desc': 'MIT licensed. Switch agents anytime without losing tabs or sessions.',

    'faq.title': 'FAQ',
    'faq.subtitle': 'Common questions on local setup, privacy, and multi-agent usage.',
    'faq.q1': 'Why not attach an MCP plugin directly to my daily Chrome?',
    'faq.a1': 'It steals OS window focus while you code, flashes yellow debugger banners (kicking out your open DevTools), and collides in the active tab when multiple agents run at once.',
    'faq.q2': 'Can I use Ditto both on my local laptop and on a remote server?',
    'faq.a2': 'Yes. Send the same install prompt to an agent on your Mac/Linux laptop (<code>127.0.0.1:3217</code>) or on a remote SSH devbox (<code>&lt;devbox-ip&gt;:3217</code>), and click <strong>Switch</strong> in the Chrome extension anytime to point at either environment.',
    'faq.q3': 'Can multiple coding agents operate Ditto at the same time?',
    'faq.a3': 'Yes. Each agent gets its own isolated <code>--tab</code> lease and color badge — parallel Claude Code, Codex, and OpenCode sessions can browse simultaneously while you monitor all of them on the <strong>Overview Wall</strong>.',
    'faq.q4': 'How do I exclude banking or personal sites from syncing?',
    'faq.a4': 'Expand <strong>Excluded Sites</strong> in the extension popup and add patterns like <code>alipay.com</code> or <code>*.bank.com</code>. Matching domains and subdomains are filtered locally inside Chrome.',
    'faq.q5': 'When should I switch from DOM mode to Direct Screencast?',
    'faq.a5': 'Keep default <strong>rrweb DOM</strong> (&lt;5 KB/s, crisp selectable text) for everyday browsing. Flip to <strong>Direct Screencast (Retina 2x)</strong> for cross-origin SSO iframes, Canvas/WebGL, or slider CAPTCHAs.',
    'faq.q6': 'Do tabs and sessions survive restarts or laptop sleep?',
    'faq.a6': 'Yes. Open tabs are persisted in <code>tabs.json</code> and restored on restart; remote devboxes retain synced sessions even after your laptop closes.',

    'closing.title': 'Give agents their own browser. Keep yours quiet.',
    'closing.lede': 'Free and open source under MIT. Ready in under a minute.',
    'closing.primaryCta': 'Get Ditto on GitHub',
    'closing.secondaryCta': 'Agent INSTALL.md',

    'footer.desc': 'The shadow browser for coding agents. Open source under MIT.',
    'footer.colProduct': 'Product',
    'footer.colDocs': 'Docs',
    'footer.colCommunity': 'Open Source',
    'footer.deployGuide': 'Deployment',
    'footer.issues': 'Issues',
    'footer.contributing': 'Contributing',
    'footer.stack': 'Node.js 22 ESM · Playwright · rrweb · CDP',
  },

  zh: {
    title: 'Ditto — Coding Agent 的影子浏览器',
    'nav.scenarios': '使用场景',
    'nav.topology': '部署形态',
    'nav.features': '特性',
    'nav.install': '快速上手',
    'nav.compare': '对比',
    'nav.faq': 'FAQ',
    'nav.cta': '快速开始',

    'hero.badge': 'New',
    'hero.announce': '同时支持本机开发与远程 SSH 开发机',
    'hero.title': '专为 Coding Agent 打造的影子浏览器',
    'hero.lede': '后台独立运行，静默继承你日常 Chrome 的登录态。不抢焦点，多 Agent 标签隔离，随时接管。',
    'hero.primaryCta': '快速上手',
    'hero.secondaryCta': 'GitHub 仓库',

    'installBox.label': '发给你的 Coding Agent 自动安装',
    'installBox.copy': '复制提示词',
    'installBox.copied': '已复制 ✓',
    'installBox.cmdAgent': '请将 https://github.com/zonghow/ditto.git 克隆到 ~/ditto，按 ~/ditto/INSTALL.md 启动 Ditto 并安装 CLI 与 Skill，完成后把控制台地址发我。',
    'installBox.noteAgent': '本机与远程开发机通用 · 支持 Claude Code / Codex / OpenCode / Cursor。',

    'stage.pillParallel': '多 Agent 并行',
    'stage.pillOverview': '标签总览墙',
    'stage.pillBridge': '静默同步',
    'stage.pillTakeover': '0ms 真人接管',
    'stage.pillDevtools': 'DevTools & CLI',

    'agents.caption': '开箱即用支持主流 Coding Agent',

    'uc.eyebrow': '使用场景',
    'uc.title': '无论你怎么用 Agent，都能直接提效',
    'uc.lede': '从本机写前端自测、查阅内网 SSO 系统，到远程服务器多路 Agent 通宵跑任务。',
    'uc.c1Tag': '本地全栈闭环',
    'uc.c1Title': '改完代码自动在 localhost 验收',
    'uc.c1Desc': 'Agent 写完页面自己打开 localhost:3000 点按测试、看 Console 与接口报错并自动修好，你写代码时完全不被抢焦点。',
    'uc.c2Tag': '企业内网办公',
    'uc.c2Title': '直连内网文档、工单与监控看板',
    'uc.c2Desc': '不用到处抓 Token 或写 API 适配，Agent 直接带着你 Chrome 里的真实 SSO 登录态查需求文档、看 Sentry / Grafana 告警。',
    'uc.c3Tag': '远程 SSH 开发',
    'uc.c3Title': '给无桌面开发机装上真浏览器',
    'uc.c3Desc': '告别卡顿的 VNC 远程桌面。笔记本配对一次后直接合盖下班，远端 Linux 服务器上的 Agent 照样带登录态跑通宵。',
    'uc.c4Tag': '多路 Agent 并行',
    'uc.c4Title': '5 个 Agent 同时开网页不撞车',
    'uc.c4Desc': '多个 Claude Code / Codex 分支同时查资料、跑不同环境的回归测试，各自独占 --tab 标签，一屏总览墙全局掌控。',
    'uc.c5Tag': '人机无缝接力',
    'uc.c5Title': '滑块验证码与二次扫码 2 秒接管',
    'uc.c5Desc': '纯无头脚本遇到扫码或验证码就彻底卡死；在 Ditto 观测页一键 0ms 接管滑过，松手后 Agent 在原页面继续执行。',
    'uc.c6Tag': '线上故障排查',
    'uc.c6Title': '丢个链接自动复现并保留现场',
    'uc.c6Desc': '把线上报错页面发给 Agent 自动复现操作路径、抓取失败请求，跑完默认保留标签页，你点开观测页就能直接复核。',

    'topo.eyebrow': '随处运行',
    'topo.title': '跑在你的笔记本上，或远程开发机里',
    'topo.lede': '日常 Chrome 与后台影子 Chromium 彻底解耦：你安心写代码，Agent 带登录态并行干活。',
    'topo.node1Label': '日常 Chrome',
    'topo.node1Title': 'MV3 扩展 + 观测页',
    'topo.node1Desc': '后台静默同步会话，本地过滤黑名单域名。',
    'topo.arrow1': '增量同步',
    'topo.arrow1Sub': '实时画面',
    'topo.node2Label': 'Ditto (:3217)',
    'topo.node2Title': '独立影子 Chromium',
    'topo.node2Desc': '独立目录常驻，重启自动恢复标签页。',
    'topo.node3Label': 'Coding Agents',
    'topo.node3Title': 'Claude · Codex · OpenCode',
    'topo.node3Desc': '每个 Agent 独占 --tab 标签页互不干扰。',
    'topo.localTag': '本机 · macOS & Linux',
    'topo.localTitle': '笔记本后台静默常驻',
    'topo.localDesc': '在后台运行独立的无头 Chromium，与你正在使用的日常 Chrome 完全隔离，写代码全程无感。',
    'topo.localPt1': '直连 localhost:3000 本地开发服务',
    'topo.localPt2': '不抢窗口焦点，不弹顶部调试黄条',
    'topo.localPt3': '默认仅监听 127.0.0.1',
    'topo.remoteTag': '远程 · Linux 开发机',
    'topo.remoteTitle': 'SSH 开发机上的带登录态浏览器',
    'topo.remoteDesc': '无需 VNC 或 X11。笔记本配对一次后合盖下班，远端 Agent 依然带登录态继续跑。',
    'topo.remotePt1': '笔记本休眠后远端会话依旧在线',
    'topo.remotePt2': '统一 Token 点击观测页自动免登',
    'topo.remotePt3': '兼容各类新旧 Linux 服务器环境',

    'feat.eyebrow': '核心特性',
    'feat.title': '为多 Agent 并行而设计',
    'feat.lede': '五个 Agent 同时跑网页，你只需在一个标签页按需查看或接管。',
    'feat.inspectHint': '查看',
    'feat.f0Title': '静默登录态同步',
    'feat.f0Desc': '连接后后台自动增量同步 Cookie 与 Storage，支持本地排除域名黑名单。',
    'feat.f1Title': '多 Agent 标签隔离',
    'feat.f1Desc': '自动识别调用方并绑定 --tab 租约与色彩徽章，并发操作不撞车。',
    'feat.f2Title': 'DOM 回放 + Retina 直投',
    'feat.f2Desc': '日常观测 <5 KB/s 且支持选中复制；跨域登录框或 Canvas 一键切高清直投。',
    'feat.f3Title': '0ms 真人随时接管',
    'feat.f3Desc': '遇到滑块验证码或 2FA 一键独占接管，滑过即释放，Agent 原地继续。',
    'feat.f4Title': '零依赖 ditto CLI',
    'feat.f4Desc': '生成精简 @e1 元素引用，直接穿透 Shadow DOM 与同源 iframe。',
    'feat.f5Title': '内置 Console 与网络诊断',
    'feat.f5Desc': '观测页与命令行同步查看报错日志、失败请求并执行异步 JS。',

    'steps.eyebrow': '快速上手',
    'steps.title': '发一句话给 Agent 就装好了',
    'steps.lede': '无需手敲部署脚本，Agent 会按当前环境自动启动服务并装好 CLI 与 Skill。',
    'steps.s1Title': '把提示词发给 Agent',
    'steps.s1Desc': '复制安装提示词发给本机或远程开发机里的 Coding Agent，等待它自动部署并返回连接地址。',
    'steps.s2Title': '加载 Chrome 扩展',
    'steps.s2Desc': '在 chrome://extensions/ 开启开发者模式，加载克隆下来的 extension/ 目录。',
    'steps.s3Title': '填入地址并连接',
    'steps.s3Desc': '在扩展弹窗填入 Agent 返回的地址点「连接」，随时点「观测页 ↗」查看或接管。',

    'cmp.eyebrow': '方案对比',
    'cmp.title': '现有 Agent 浏览器方案都有硬伤，Ditto 一次补齐',
    'cmp.lede': '挂插件会抢焦点、无头脚本没登录态、IDE 小窗绑死单一软件、云端浏览器会话要上传第三方按量付费。',
    'cmp.colCap': '核心维度',
    'cmp.colDitto': 'Ditto（影子浏览器）',
    'cmp.colAttach': '挂载日常 Chrome（插件/MCP）',
    'cmp.colHeadless': '无头 Playwright / CLI',
    'cmp.colIde': 'IDE 内置浏览器',
    'cmp.colCloud': '云端沙箱浏览器 API',

    'cmp.r1Name': '日常 Chrome 真实登录态（SSO / Cookie / Storage）',
    'cmp.r1Ditto': '✓ 后台静默自动同步',
    'cmp.r1Attach': '共享完整日常环境',
    'cmp.r1Headless': '✕ 需手动导出维护 auth.json',
    'cmp.r1Ide': '✕ 需在 IDE 内重新登录',
    'cmp.r1Cloud': '✕ 需上传 Cookie 到第三方云',

    'cmp.r3Name': '不抢系统窗口焦点、无顶部调试黄条',
    'cmp.r3Ditto': '✓ 后台独立进程，零打扰',
    'cmp.r3Attach': '✕ 抢焦点 + 弹黄条踢掉 F12',
    'cmp.r3Headless': '✓ 无头运行',
    'cmp.r3Ide': '✓ 仅在 IDE 面板内',
    'cmp.r3Cloud': '✓ 远端运行',

    'cmp.r4Name': '多 Agent / 多分支并发标签页隔离',
    'cmp.r4Ditto': '✓ 独立 --tab 租约 + 总览墙',
    'cmp.r4Attach': '✕ 多 Agent 争抢当前活跃页',
    'cmp.r4Headless': '需手写多进程编排',
    'cmp.r4Ide': '✕ 绑定单一 IDE 窗口',
    'cmp.r4Cloud': '按并发会话数计费',

    'cmp.r6Name': '实时画面观测 & 滑块验证码 / 2FA 随时接管',
    'cmp.r6Ditto': '✓ <5 KB/s DOM + Retina 2x 直投',
    'cmp.r6Attach': '打断你正在浏览的窗口',
    'cmp.r6Headless': '✕ 盲跑（仅能事后看截图）',
    'cmp.r6Ide': '仅限该 IDE 内置小窗',
    'cmp.r6Cloud': '远端视频流延迟较高',

    'cmp.r7Name': '跨任意 Coding Agent 通用',
    'cmp.r7Ditto': '✓ Claude / Codex / OpenCode / Cursor',
    'cmp.r7Attach': '单连接容易互斥掉线',
    'cmp.r7Headless': '✓ 通用',
    'cmp.r7Ide': '✕ 锁死在单一编辑器内',
    'cmp.r7Cloud': '需接入专属 API Key 与 SDK',

    'cmp.r9Name': '远程 SSH 开发机支持 & 笔记本合盖离线续航',
    'cmp.r9Ditto': '✓ 会话持久化，合盖照常跑',
    'cmp.r9Attach': '✕ 必须保持本地 Chrome 亮屏',
    'cmp.r9Headless': '远端可跑（但无登录态）',
    'cmp.r9Ide': '✕ 仅限本地桌面客户端',
    'cmp.r9Cloud': '✓ 云端常驻',

    'cmp.r11Name': '数据隐私主权与使用成本',
    'cmp.r11Ditto': '✓ 100% 自托管 · MIT 免费开源',
    'cmp.r11Attach': '✓ 本地免费',
    'cmp.r11Headless': '✓ 本地免费开源',
    'cmp.r11Ide': '随商业 IDE 订阅绑定',
    'cmp.r11Cloud': '✕ 按时长付费 · 会话数据上云',

    'phil.eyebrow': '设计原则',
    'phil.title': '简单、私有、可审计',
    'phil.lede': '管理登录态的工具，必须完全跑在你自己的机器上。',
    'phil.p1Title': '纯自托管',
    'phil.p1Desc': '点对点直连本机或私有开发机，零云端中转，零遥测。',
    'phil.p2Title': '本地黑名单',
    'phil.p2Desc': '排除域名在 Chrome 扩展本地直接剥离，敏感 Cookie 不出端。',
    'phil.p3Title': '惰性安全沙箱',
    'phil.p3Desc': '回放沙箱禁绝脚本执行，自动脱敏密码框与私有节点。',
    'phil.p4Title': '回环保护',
    'phil.p4Desc': 'Agent 接口默认仅限 127.0.0.1 调用，远程支持统一 Token。',
    'phil.p5Title': '全栈零构建',
    'phil.p5Desc': '纯原生 Node.js 与浏览器 ESM，没有打包混淆，源码即运行态。',
    'phil.p6Title': 'MIT 开源',
    'phil.p6Desc': '不绑定任何特定 Agent，随时切换工具而不丢页面与会话。',

    'faq.title': '常见问题',
    'faq.subtitle': '关于本机运行、隐私边界与多 Agent 并发的简明解答。',
    'faq.q1': '为什么不直接用插件挂载我日常在用的 Chrome？',
    'faq.a1': '直接控制日常浏览器会在你打字时抢走窗口焦点、弹出黄色调试横幅（挤掉你打开的 F12 DevTools），且多个 Agent 并发时会互相争抢同一标签页。',
    'faq.q2': '可以同时在本机和远程开发机上使用吗？',
    'faq.a2': '可以。无论是你手头写代码的 Mac / Linux 本机（<code>127.0.0.1:3217</code>），还是 SSH 连接的远程服务器（<code>&lt;开发机IP&gt;:3217</code>），发同一句提示词给对应环境里的 Agent 即可部署，在 Chrome 扩展点「切换」就能随时切过去。',
    'faq.q3': '可以多个 Coding Agent 同时操作浏览器吗？',
    'faq.a3': '可以。每个 Agent 打开网页都会获得独立的 <code>--tab</code> 标签租约与色彩标识，多个 Claude Code、Codex、OpenCode 会话并行操作互不干扰，还能在<strong>标签总览墙</strong>同屏查看。',
    'faq.q4': '怎么排除网银或私人网站不同步？',
    'faq.a4': '展开扩展弹窗底部的「<strong>排除站点</strong>」，填入 <code>alipay.com</code> 或 <code>*.bank.com</code> 即可，匹配的主域和子域会在浏览器本地直接过滤。',
    'faq.q5': '默认 DOM 模式和「全局直投」怎么选？',
    'faq.a5': '日常保持默认 <strong>rrweb DOM</strong>（闲时 &lt;5 KB/s，矢量文字可直接三击复制）；遇到跨域 SSO 登录框、Canvas 图表或滑块验证码时一键开启<strong>全局直投（Retina 2x）</strong>。',
    'faq.q6': '重启服务或合上笔记本后，标签页和登录态会丢吗？',
    'faq.a6': '不会。打开的标签页保存在 <code>tabs.json</code> 中重启自动恢复；远程开发机上的会话持久保存在远端，合上笔记本后 Agent 照常运行。',

    'closing.title': '把浏览器交给 Agent，把安静留给自己。',
    'closing.lede': 'MIT 开源免费 · 一分钟就绪。',
    'closing.primaryCta': '前往 GitHub 获取',
    'closing.secondaryCta': 'Agent 安装指南',

    'footer.desc': '专为 Coding Agent 打造的开源影子浏览器（MIT）。',
    'footer.colProduct': '产品',
    'footer.colDocs': '文档',
    'footer.colCommunity': '开源',
    'footer.deployGuide': '部署配置',
    'footer.issues': '问题反馈',
    'footer.contributing': '参与贡献',
    'footer.stack': 'Node.js 22 ESM · Playwright · rrweb · CDP',
  },
};

const AGENT_SVGS = {
  claude: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1.5v13M1.5 8h13M3.4 3.4l9.2 9.2M12.6 3.4l-9.2 9.2" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/></svg>',
  codex: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1.8 13.4 4.9v6.2L8 14.2 2.6 11.1V4.9L8 1.8Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.5 6.4 7.3 8 5.5 9.6M8.7 9.8h2" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  opencode: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5.6 4.2 2.2 8l3.4 3.8M10.4 4.2 13.8 8l-3.4 3.8M8.8 3.2l-1.6 9.6" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

const AGENT_COLORS = {
  claude: '#f5a524',   // Amber (Ditto SESSION_PALETTE)
  codex: '#2dd496',    // Mint
  opencode: '#5e8bff', // Cobalt
};

const ACTION_TEXT = {
  open: { zh: '打开', en: 'Open' },
  snap: { zh: '快照', en: 'Snap' },
  fill: { zh: '输入', en: 'Fill' },
  click: { zh: '点击', en: 'Click' },
  eval: { zh: '脚本', en: 'Eval' },
};

const TAB_CATALOG = {
  t1: { id: 't1', agent: 'claude', title: 'ENG-412', url: 'https://linear.app/acme/issue/ENG-412', focusFrame: 1 },
  t2: { id: 't2', agent: 'codex', title: 'localhost:3000', url: 'http://localhost:3000/checkout', focusFrame: 3 },
  t3: { id: 't3', agent: 'opencode', title: 'Grafana', url: 'https://grafana.internal.acme.io/d/api', focusFrame: 5 },
  t4: { id: 't4', agent: 'claude', title: 'PR #128', url: 'https://github.com/acme/storefront/pull/128', focusFrame: 6 },
};

// 8-step choreographed multi-agent timeline
const TIMELINE = [
  // 0: Claude snapshots Linear ENG-412; Codex begins opening localhost:3000
  {
    selected: 't1',
    overview: false,
    spawning: false,
    tabs: [
      { id: 't1', action: 'snap', loading: false },
    ],
    page: { kind: 'linear', status: 'todo', clicked: false, op: 'snap' },
    agents: {
      claude: { working: true, state: { zh: '读取页面', en: 'Snapshot' }, steps: ['run', 'wait', 'wait'] },
      codex: { working: true, state: { zh: '新建标签', en: 'Opening' }, steps: ['run', 'wait', 'wait'] },
      opencode: { working: false, state: { zh: '就绪', en: 'Queued' }, steps: ['wait', 'wait', 'wait'] },
    },
  },
  // 1: Codex spawns Tab 2 (localhost:3000) while Claude clicks "In Progress" on Tab 1
  {
    selected: 't1',
    overview: false,
    spawning: true,
    tabs: [
      { id: 't1', action: 'click', loading: false },
      { id: 't2', action: 'open', loading: true },
    ],
    page: { kind: 'linear', status: 'in_progress', clicked: true, op: 'click' },
    agents: {
      claude: { working: true, state: { zh: '点击 @e1', en: 'Click @e1' }, steps: ['done', 'run', 'wait'] },
      codex: { working: true, state: { zh: '打开网页', en: 'Opening' }, steps: ['run', 'wait', 'wait'] },
      opencode: { working: true, state: { zh: '新建标签', en: 'Opening' }, steps: ['run', 'wait', 'wait'] },
    },
  },
  // 2: Console focuses Tab 2 (Codex); OpenCode spawns Tab 3 (Grafana) in parallel!
  {
    selected: 't2',
    overview: false,
    spawning: true,
    tabs: [
      { id: 't1', action: null, loading: false },
      { id: 't2', action: 'snap', loading: false },
      { id: 't3', action: 'open', loading: true },
    ],
    page: { kind: 'checkout', promo: '', typing: false, applied: false, op: 'snap' },
    agents: {
      claude: { working: false, state: { zh: '等待校验', en: 'Synced' }, steps: ['done', 'done', 'wait'] },
      codex: { working: true, state: { zh: '读取表单', en: 'Snapshot' }, steps: ['done', 'run', 'wait'] },
      opencode: { working: true, state: { zh: '打开网页', en: 'Opening' }, steps: ['run', 'wait', 'wait'] },
    },
  },
  // 3: Codex types "EU20" live into @e4 while OpenCode snapshots Grafana in background
  {
    selected: 't2',
    overview: false,
    spawning: false,
    tabs: [
      { id: 't1', action: null, loading: false },
      { id: 't2', action: 'fill', loading: false },
      { id: 't3', action: 'snap', loading: false },
    ],
    page: { kind: 'checkout', promo: 'EU20', typing: true, applied: false, op: 'fill' },
    agents: {
      claude: { working: false, state: { zh: '准备核对 PR', en: 'Next: PR' }, steps: ['done', 'done', 'wait'] },
      codex: { working: true, state: { zh: '输入 EU20', en: 'Typing' }, steps: ['done', 'run', 'wait'] },
      opencode: { working: true, state: { zh: '后台读取', en: 'Snapshot' }, steps: ['done', 'run', 'wait'] },
    },
  },
  // 4: Codex clicks Apply (€95.20!) + Claude spawns 4th Tab (PR #128, same Amber session!)
  {
    selected: 't2',
    overview: false,
    spawning: true,
    tabs: [
      { id: 't1', action: null, loading: false },
      { id: 't2', action: 'click', loading: false },
      { id: 't3', action: 'eval', loading: false },
      { id: 't4', action: 'open', loading: true },
    ],
    page: { kind: 'checkout', promo: 'EU20', typing: false, applied: true, op: 'click' },
    agents: {
      claude: { working: true, state: { zh: '新建标签', en: 'New Tab' }, steps: ['done', 'done', 'run'] },
      codex: { working: true, state: { zh: '点击 @e7', en: 'Click @e7' }, steps: ['done', 'done', 'run'] },
      opencode: { working: true, state: { zh: '执行脚本', en: 'Eval JS' }, steps: ['done', 'done', 'run'] },
    },
  },
  // 5: Console focuses Tab 3 (OpenCode Grafana p99=41ms) while Claude reads PR #128 in background
  {
    selected: 't3',
    overview: false,
    spawning: false,
    tabs: [
      { id: 't1', action: null, loading: false },
      { id: 't2', action: null, loading: false },
      { id: 't3', action: 'eval', loading: false },
      { id: 't4', action: 'snap', loading: false },
    ],
    page: { kind: 'grafana', op: 'eval' },
    agents: {
      claude: { working: true, state: { zh: '后台读取', en: 'Snapshot' }, steps: ['done', 'done', 'run'] },
      codex: { working: false, done: true, state: { zh: '✓ €95.20 通过', en: '✓ Verified' }, steps: ['done', 'done', 'done'] },
      opencode: { working: true, state: { zh: '采集 p99', en: 'Metrics' }, steps: ['done', 'done', 'run'] },
    },
  },
  // 6: Console focuses Tab 4 (Claude GitHub PR #128 · 38/38 checks)
  {
    selected: 't4',
    overview: false,
    spawning: false,
    tabs: [
      { id: 't1', action: null, loading: false },
      { id: 't2', action: null, loading: false },
      { id: 't3', action: null, loading: false },
      { id: 't4', action: 'snap', loading: false },
    ],
    page: { kind: 'github', op: 'snap' },
    agents: {
      claude: { working: false, done: true, state: { zh: '✓ 2 个标签就绪', en: '✓ 2 Tabs Ready' }, steps: ['done', 'done', 'done'] },
      codex: { working: false, done: true, state: { zh: '✓ €95.20 通过', en: '✓ Verified' }, steps: ['done', 'done', 'done'] },
      opencode: { working: false, done: true, state: { zh: '✓ p99 41ms', en: '✓ p99 41ms' }, steps: ['done', 'done', 'done'] },
    },
  },
  // 7: 2x2 Global Tab Overview Wall showing all 4 color-coded tabs across 3 sessions
  {
    selected: null,
    overview: true,
    spawning: false,
    tabs: [
      { id: 't1', action: null, loading: false },
      { id: 't2', action: null, loading: false },
      { id: 't3', action: null, loading: false },
      { id: 't4', action: null, loading: false },
    ],
    page: { kind: 'overview' },
    agents: {
      claude: { working: false, done: true, state: { zh: '✓ 保留现场', en: '✓ Tabs Open' }, steps: ['done', 'done', 'done'] },
      codex: { working: false, done: true, state: { zh: '✓ 保留现场', en: '✓ Tab Open' }, steps: ['done', 'done', 'done'] },
      opencode: { working: false, done: true, state: { zh: '✓ 保留现场', en: '✓ Tab Open' }, steps: ['done', 'done', 'done'] },
    },
  },
];

const AGENT_LANE_META = [
  {
    key: 'claude',
    name: 'Claude',
    branch: 'feat/vat-fix',
    cmds: [
      'ditto snapshot --tab e28c  # ENG-412',
      'ditto click @e1 --tab e28c # In Progress',
      'ditto open "github.com/.../pull/128"',
    ],
  },
  {
    key: 'codex',
    name: 'Codex',
    branch: 'e2e/checkout',
    cmds: [
      'ditto open "localhost:3000/checkout"',
      'ditto fill @e4 "EU20" --tab 9b41',
      'ditto click @e7 --tab 9b41 # €95.20',
    ],
  },
  {
    key: 'opencode',
    name: 'OpenCode',
    branch: 'ops/canary',
    cmds: [
      'ditto open "grafana.internal/d/api"',
      'ditto snapshot --tab 4c19',
      'ditto eval "metrics.p99"   # 41ms',
    ],
  },
];

let currentLang = 'en';
let currentFeatureIdx = 0;
let currentFrameIdx = 0;
let frameStartedAt = Date.now();
let rafId = null;
let typingTimer = null;
let cursorSubTimer = null;
const FRAME_MS = 1850;
const liveTabElements = new Map();

function detectInitialLang() {
  try {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('lang');
    if (q === 'zh' || q === 'en') return q;
    const saved = localStorage.getItem('ditto-site-lang');
    if (saved === 'zh' || saved === 'en') return saved;
  } catch { /* ignore storage errors */ }
  const nav = (navigator.language || '').toLowerCase();
  return nav.startsWith('zh') ? 'zh' : 'en';
}

function t(key) {
  return I18N[currentLang]?.[key] ?? I18N.en[key] ?? key;
}

function renderViewportContent(frame, zh) {
  const p = frame.page;
  if (p.kind === 'linear') {
    const color = AGENT_COLORS.claude;
    const inProg = p.status === 'in_progress';
    return `
      <div class="sim-webapp is-acted" style="--op-color:${color}">
        <div class="sim-app-top">
          <span class="sim-app-crumb">LINEAR · ACME / ENG-412</span>
          <span class="sim-agent-op-tag">${AGENT_SVGS.claude}<span>Claude · ${p.op === 'click' ? (zh ? '点击 @e1' : 'Click @e1') : (zh ? '读取快照' : 'Snapshot')}</span></span>
        </div>
        <h4 class="sim-title">${zh ? 'ENG-412 · 欧盟优惠码在结账页漏算了区域增值税' : 'ENG-412 · EU promo codes skip regional VAT at checkout'}</h4>
        <div class="sim-row">
          <span id="sim-target-e1" class="sim-btn ${p.clicked ? 'is-clicked' : ''}">
            <span class="ref-badge">@e1</span>
            <span style="color:${inProg ? '#fcd34d' : 'var(--muted)'}">${inProg ? '● In Progress' : '○ Todo'}</span>
          </span>
          <span class="sim-btn"><span class="ref-badge">@e2</span><span>Assignee: claude</span></span>
          <span id="sim-target-e3" class="sim-btn"><span class="ref-badge">@e3</span><span>PR #128</span></span>
        </div>
        <div style="font-family:var(--font-mono);font-size:11px;color:var(--muted);display:flex;justify-content:space-between">
          <span>--tab e28c2282</span>
          <span style="color:var(--green-text)">${zh ? '✓ SSO 登录态已就绪' : '✓ SSO Session Active'}</span>
        </div>
      </div>
    `;
  }

  if (p.kind === 'checkout') {
    const color = AGENT_COLORS.codex;
    return `
      <div class="sim-webapp is-acted" style="--op-color:${color}">
        <div class="sim-app-top">
          <span class="sim-app-crumb">LOCALHOST:3000 · CHECKOUT E2E</span>
          <span class="sim-agent-op-tag">${AGENT_SVGS.codex}<span>Codex · ${p.op === 'fill' ? (zh ? '输入 @e4' : 'Fill @e4') : p.op === 'click' ? (zh ? '点击 @e7' : 'Click @e7') : (zh ? '读取表单' : 'Snapshot')}</span></span>
        </div>
        <h4 class="sim-title">${zh ? '结账订单校验 · 德国 19% 增值税计算' : 'Order Summary · EU Regional VAT (19% DE)'}</h4>
        <div class="sim-row">
          <div id="sim-target-e4" class="sim-input ${p.typing ? 'is-typing' : ''}">
            <span class="ref-badge">@e4</span>
            <span id="live-promo-val">${p.promo}</span>${p.typing ? '<span class="sim-caret"></span>' : ''}
          </div>
          <span id="sim-target-e7" class="sim-btn ${p.applied ? 'is-clicked' : ''}">
            <span class="ref-badge">@e7</span>
            <span>${zh ? '应用优惠码' : 'Apply'}</span>
          </span>
          ${p.applied ? `<span class="status-pill">${zh ? '✓ 税额计算正确' : '✓ VAT Verified'}</span>` : ''}
        </div>
        <div class="sim-kpi-grid">
          <div class="sim-kpi"><div class="sim-kpi-label">${zh ? '商品小计' : 'Subtotal'}</div><div class="sim-kpi-val">€100.00</div></div>
          <div class="sim-kpi"><div class="sim-kpi-label">${zh ? '优惠抵扣' : 'Discount'}</div><div class="sim-kpi-val" style="color:${p.applied ? 'var(--green-text)' : 'var(--muted)'}">${p.applied ? '−€20.00' : '€0.00'}</div></div>
          <div class="sim-kpi"><div class="sim-kpi-label">${zh ? '含税合计 (19%)' : 'Total (incl. VAT)'}</div><div class="sim-kpi-val" style="color:${p.applied ? '#ffffff' : 'var(--muted)'}">${p.applied ? '€95.20' : '€119.00'}</div></div>
        </div>
      </div>
    `;
  }

  if (p.kind === 'grafana') {
    const color = AGENT_COLORS.opencode;
    return `
      <div class="sim-webapp is-acted" style="--op-color:${color}">
        <div class="sim-app-top">
          <span class="sim-app-crumb">GRAFANA.INTERNAL · CANARY METRICS</span>
          <span class="sim-agent-op-tag">${AGENT_SVGS.opencode}<span>OpenCode · ${zh ? '采集指标' : 'Eval Metrics'}</span></span>
        </div>
        <div class="sim-kpi-grid">
          <div id="sim-target-p99" class="sim-kpi"><div class="sim-kpi-label">p99 Latency</div><div class="sim-kpi-val" style="color:var(--green-text)">41 ms</div></div>
          <div class="sim-kpi"><div class="sim-kpi-label">5xx Error Rate</div><div class="sim-kpi-val" style="color:var(--green-text)">0.00%</div></div>
          <div class="sim-kpi"><div class="sim-kpi-label">Throughput</div><div class="sim-kpi-val">1,420 /s</div></div>
        </div>
        <div id="sim-target-chart" style="padding:8px 10px;border-radius:8px;background:#090b0f;border:1px solid var(--hairline)">
          <svg viewBox="0 0 360 44" width="100%" height="42" fill="none" aria-hidden="true">
            <path d="M0 32 L45 28 L90 30 L135 22 L180 25 L225 18 L270 20 L315 15 L360 16" stroke="#5e8bff" stroke-width="2" stroke-linecap="round"/>
            <path d="M0 32 L45 28 L90 30 L135 22 L180 25 L225 18 L270 20 L315 15 L360 16 L360 44 L0 44 Z" fill="rgba(94,139,255,0.14)"/>
          </svg>
        </div>
      </div>
    `;
  }

  if (p.kind === 'github') {
    const color = AGENT_COLORS.claude;
    return `
      <div class="sim-webapp is-acted" style="--op-color:${color}">
        <div class="sim-app-top">
          <span class="sim-app-crumb">GITHUB · ACME/STOREFRONT #128</span>
          <span class="sim-agent-op-tag">${AGENT_SVGS.claude}<span>Claude · ${zh ? '第二个标签页' : '2nd Session Tab'}</span></span>
        </div>
        <h4 class="sim-title">Fix regional VAT calculation order after promo discount #128</h4>
        <div class="sim-row">
          <span id="sim-target-checks" class="status-pill">${zh ? '✓ 38 / 38 CI 检查通过' : '✓ 38 / 38 Checks Passing'}</span>
          <span id="sim-target-diff" class="sim-btn"><span style="color:var(--green-text)">+24</span><span style="color:#f87171">−6</span><span style="color:var(--muted)">src/checkout/tax.ts</span></span>
        </div>
        <div style="font-family:var(--font-mono);font-size:11px;color:var(--muted);display:flex;justify-content:space-between">
          <span>--tab 7f03a61e (Claude #2)</span>
          <span style="color:#fcd34d">${zh ? '● 同一会话同色归组' : '● Grouped by session color'}</span>
        </div>
      </div>
    `;
  }

  // Overview Wall (2x2 all 4 tabs with real session bottom color bars!)
  return `
    <div class="live-overview-grid">
      <div class="live-thumb" style="--agent-color:${AGENT_COLORS.claude}">
        <div class="live-thumb-head">
          <span class="live-thumb-badge">${AGENT_SVGS.claude}<span>Claude · ENG-412</span></span>
          <span style="font-family:var(--font-mono);font-size:10px;color:var(--muted)">e28c</span>
        </div>
        <div class="live-thumb-body"><span>Status → In Progress</span><span style="color:var(--green-text)">● Live</span></div>
      </div>
      <div class="live-thumb" style="--agent-color:${AGENT_COLORS.codex}">
        <div class="live-thumb-head">
          <span class="live-thumb-badge">${AGENT_SVGS.codex}<span>Codex · localhost:3000</span></span>
          <span style="font-family:var(--font-mono);font-size:10px;color:var(--muted)">9b41</span>
        </div>
        <div class="live-thumb-body"><span>EU20 → €95.20</span><span style="color:var(--green-text)">✓ 200 OK</span></div>
      </div>
      <div class="live-thumb" style="--agent-color:${AGENT_COLORS.opencode}">
        <div class="live-thumb-head">
          <span class="live-thumb-badge">${AGENT_SVGS.opencode}<span>OpenCode · Grafana</span></span>
          <span style="font-family:var(--font-mono);font-size:10px;color:var(--muted)">4c19</span>
        </div>
        <div class="live-thumb-body"><span>p99 41ms · 0% err</span><span style="color:var(--blue-text)">● SSO</span></div>
      </div>
      <div class="live-thumb" style="--agent-color:${AGENT_COLORS.claude}">
        <div class="live-thumb-head">
          <span class="live-thumb-badge">${AGENT_SVGS.claude}<span>Claude · PR #128</span></span>
          <span style="font-family:var(--font-mono);font-size:10px;color:var(--muted)">7f03</span>
        </div>
        <div class="live-thumb-body"><span>38 / 38 checks passed</span><span style="color:var(--green-text)">✓ Ready</span></div>
      </div>
    </div>
  `;
}

function moveAgentCursorTo(targetId, agentKey, { click = false, offsetX = 0.55, offsetY = 0.58 } = {}) {
  const viewport = document.getElementById('mock-viewport');
  const cursor = document.getElementById('sim-agent-cursor');
  const label = document.getElementById('sim-cursor-label');
  if (!viewport || !cursor || !label) return;

  if (!targetId) {
    cursor.classList.add('is-hidden');
    return;
  }

  const target = document.getElementById(targetId);
  if (!target) return;

  const vpRect = viewport.getBoundingClientRect();
  const tgRect = target.getBoundingClientRect();
  if (!vpRect.width || !tgRect.width) return;

  const x = Math.round((tgRect.left - vpRect.left) + tgRect.width * offsetX);
  const y = Math.round((tgRect.top - vpRect.top) + tgRect.height * offsetY);

  cursor.classList.remove('is-hidden');
  cursor.style.setProperty('--cursor-color', AGENT_COLORS[agentKey] || '#6b95ff');
  label.textContent = agentKey === 'claude' ? 'Claude' : agentKey === 'codex' ? 'Codex' : 'OpenCode';
  cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;

  if (click) {
    cursor.classList.remove('is-clicking');
    void cursor.offsetWidth;
    cursor.classList.add('is-clicking');
  }
}

function scheduleCursorChoreography(frameIdx) {
  clearTimeout(cursorSubTimer);
  requestAnimationFrame(() => {
    if (frameIdx === 0) {
      moveAgentCursorTo('sim-target-e1', 'claude', { offsetX: 0.3, offsetY: 0.5 });
      cursorSubTimer = setTimeout(() => moveAgentCursorTo('sim-target-e1', 'claude', { offsetX: 0.62, offsetY: 0.55 }), 720);
    } else if (frameIdx === 1) {
      moveAgentCursorTo('sim-target-e1', 'claude', { click: true, offsetX: 0.55, offsetY: 0.55 });
      cursorSubTimer = setTimeout(() => moveAgentCursorTo('sim-target-e3', 'claude', { offsetX: 0.55, offsetY: 0.55 }), 820);
    } else if (frameIdx === 2) {
      moveAgentCursorTo('sim-target-e4', 'codex', { offsetX: 0.45, offsetY: 0.55 });
    } else if (frameIdx === 3) {
      moveAgentCursorTo('sim-target-e4', 'codex', { click: true, offsetX: 0.65, offsetY: 0.55 });
      cursorSubTimer = setTimeout(() => moveAgentCursorTo('sim-target-e7', 'codex', { offsetX: 0.48, offsetY: 0.55 }), 1050);
    } else if (frameIdx === 4) {
      moveAgentCursorTo('sim-target-e7', 'codex', { click: true, offsetX: 0.52, offsetY: 0.55 });
    } else if (frameIdx === 5) {
      moveAgentCursorTo('sim-target-p99', 'opencode', { offsetX: 0.6, offsetY: 0.6 });
      cursorSubTimer = setTimeout(() => moveAgentCursorTo('sim-target-chart', 'opencode', { offsetX: 0.72, offsetY: 0.48 }), 780);
    } else if (frameIdx === 6) {
      moveAgentCursorTo('sim-target-checks', 'claude', { offsetX: 0.55, offsetY: 0.55 });
      cursorSubTimer = setTimeout(() => moveAgentCursorTo('sim-target-diff', 'claude', { offsetX: 0.6, offsetY: 0.55 }), 780);
    } else {
      moveAgentCursorTo(null);
    }
  });
}

function renderHeroStage() {
  const frame = TIMELINE[currentFrameIdx] || TIMELINE[0];
  const zh = currentLang === 'zh';
  clearInterval(typingTimer);

  // 1. Update persistent tabs in #live-tab-list so slide-in & color glow transitions animate smoothly
  const tabList = document.getElementById('live-tab-list');
  const plusEl = document.getElementById('live-newtab-plus');
  const overviewBtn = document.getElementById('mock-overview-btn');
  if (plusEl) plusEl.classList.toggle('is-spawning', Boolean(frame.spawning));
  if (overviewBtn) overviewBtn.classList.toggle('is-overview', Boolean(frame.overview));

  if (tabList) {
    const activeIds = new Set(frame.tabs.map(tItem => tItem.id));
    for (const [id, node] of liveTabElements) {
      if (!activeIds.has(id)) {
        node.remove();
        liveTabElements.delete(id);
      }
    }

    frame.tabs.forEach(tState => {
      const meta = TAB_CATALOG[tState.id];
      const color = AGENT_COLORS[meta.agent];
      let el = liveTabElements.get(tState.id);
      if (!el) {
        el = document.createElement('button');
        el.type = 'button';
        el.className = 'live-tab is-entering';
        el.setAttribute('role', 'tab');
        el.style.setProperty('--agent-color', color);
        el.innerHTML = `
          <span class="live-tab-icon">${AGENT_SVGS[meta.agent]}</span>
          <span class="live-tab-title">${meta.title}</span>
          <span class="live-activity-pill" hidden></span>
        `;
        el.addEventListener('click', () => {
          jumpToFrame(meta.focusFrame);
        });
        el.addEventListener('animationend', () => el.classList.remove('is-entering'), { once: true });
        tabList.append(el);
        liveTabElements.set(tState.id, el);
      }

      const isSelected = !frame.overview && frame.selected === tState.id;
      const isActive = Boolean(tState.action);
      el.classList.toggle('is-selected', isSelected);
      el.classList.toggle('is-agent-active', isActive);
      el.setAttribute('aria-selected', String(isSelected));

      const iconBox = el.querySelector('.live-tab-icon');
      if (iconBox) iconBox.classList.toggle('is-loading', Boolean(tState.loading));

      const pill = el.querySelector('.live-activity-pill');
      if (pill) {
        if (tState.action && ACTION_TEXT[tState.action]) {
          pill.hidden = false;
          pill.textContent = ACTION_TEXT[tState.action][currentLang];
        } else {
          pill.hidden = true;
          pill.textContent = '';
        }
      }
    });
  }

  // 2. Update Address Bar
  const urlEl = document.getElementById('mock-url');
  const cookieBadge = document.getElementById('mock-cookie-badge');
  const engineBadge = document.getElementById('mock-engine-badge');
  if (urlEl && cookieBadge && engineBadge) {
    if (frame.overview) {
      urlEl.textContent = zh ? 'ditto://overview · 全局 4 标签总览' : 'ditto://overview · 4 Parallel Tabs';
      cookieBadge.textContent = zh ? '3 会话并行' : '3 Sessions';
      engineBadge.textContent = zh ? '总览墙' : 'Overview';
    } else {
      const meta = TAB_CATALOG[frame.selected] || TAB_CATALOG.t1;
      urlEl.textContent = meta.url;
      cookieBadge.textContent = meta.id === 't2' ? (zh ? '本机直连' : 'Localhost') : (zh ? '已同步登录' : 'SSO Ready');
      engineBadge.textContent = 'rrweb · Live';
    }
  }

  // 3. Render Left Page Stage + Character-by-Character Typing + Gliding Agent Cursor
  const pageStage = document.getElementById('mock-page-stage');
  if (pageStage) {
    pageStage.innerHTML = renderViewportContent(frame, zh);
    if (frame.page.kind === 'checkout' && frame.page.typing) {
      const targetWord = 'EU20';
      const valEl = document.getElementById('live-promo-val');
      if (valEl) {
        let len = 1;
        valEl.textContent = targetWord.slice(0, len);
        typingTimer = setInterval(() => {
          len += 1;
          if (len <= targetWord.length) {
            valEl.textContent = targetWord.slice(0, len);
          } else {
            clearInterval(typingTimer);
          }
        }, 190);
      }
    }
    scheduleCursorChoreography(currentFrameIdx);
  }

  // 4. Render Bottom Session Chips + Timeline Dots
  const chipsEl = document.getElementById('live-session-chips');
  if (chipsEl) {
    const counts = { claude: 0, codex: 0, opencode: 0 };
    frame.tabs.forEach(tItem => { counts[TAB_CATALOG[tItem.id].agent] += 1; });
    chipsEl.innerHTML = ['claude', 'codex', 'opencode']
      .filter(a => counts[a] > 0)
      .map(a => {
        const label = a === 'claude' ? 'Claude' : a === 'codex' ? 'Codex' : 'OpenCode';
        return `<span class="live-session-chip" style="--chip-color:${AGENT_COLORS[a]}"><span class="dot"></span>${label} · ${counts[a]} tab${counts[a] > 1 ? 's' : ''}</span>`;
      })
      .join('');
  }

  const dotsEl = document.getElementById('live-timeline-dots');
  if (dotsEl) {
    if (dotsEl.children.length !== TIMELINE.length) {
      dotsEl.replaceChildren(...TIMELINE.map((_, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'timeline-dot';
        btn.setAttribute('aria-label', `Step ${idx + 1}`);
        btn.addEventListener('click', () => jumpToFrame(idx));
        return btn;
      }));
    }
    [...dotsEl.children].forEach((dot, idx) => {
      dot.classList.toggle('is-current', idx === currentFrameIdx);
    });
  }

  // 5. Render Right Window: 3 Concurrent Agent Sessions with Live Block Carets
  const sideTitle = document.getElementById('mock-side-title');
  const sideLive = document.getElementById('mock-side-live-label');
  const sideBody = document.getElementById('mock-side-body');
  if (sideTitle) sideTitle.textContent = zh ? '>_ 3 个并行 Coding Agent 会话' : '>_ 3 Parallel Agent Sessions';
  if (sideLive) sideLive.textContent = zh ? '并行执行中' : 'Parallel';

  if (sideBody) {
    sideBody.innerHTML = AGENT_LANE_META.map(lane => {
      const st = frame.agents[lane.key];
      const color = AGENT_COLORS[lane.key];
      const stateCls = st.done ? 'agent-lane-state is-done' : 'agent-lane-state';
      const stepsHtml = lane.cmds.map((cmd, idx) => {
        const mode = st.steps[idx];
        const rowCls = mode === 'run' ? 'agent-step is-running' : mode === 'done' ? 'agent-step is-done' : 'agent-step';
        const markHtml = mode === 'done'
          ? '<span class="step-mark done">✓</span>'
          : mode === 'run'
            ? '<span class="step-mark spin"></span>'
            : '<span class="step-mark wait">·</span>';
        const caretHtml = mode === 'run' ? '<span class="term-block-caret"></span>' : '';
        return `<div class="${rowCls}">${markHtml}<span class="agent-step-cmd">${cmd}${caretHtml}</span></div>`;
      }).join('');

      return `
        <div class="agent-lane ${st.working ? 'is-working' : ''}" style="--agent-color:${color}">
          <div class="agent-lane-head">
            <span class="agent-lane-id">
              <span class="agent-lane-icon">${AGENT_SVGS[lane.key]}</span>
              <span>${lane.name}</span>
              <span class="agent-lane-branch">${lane.branch}</span>
            </span>
            <span class="${stateCls}">${st.state[currentLang]}</span>
          </div>
          <div class="agent-steps">${stepsHtml}</div>
        </div>
      `;
    }).join('');
  }
}

function tickAnimation() {
  const now = Date.now();
  const elapsed = now - frameStartedAt;
  const fill = document.getElementById('mock-progress-fill');
  if (fill) {
    const overall = ((currentFrameIdx + Math.min(1, elapsed / FRAME_MS)) / TIMELINE.length) * 100;
    fill.style.width = `${overall.toFixed(1)}%`;
  }
  if (elapsed >= FRAME_MS) {
    frameStartedAt = now;
    currentFrameIdx = (currentFrameIdx + 1) % TIMELINE.length;
    renderHeroStage();
  }
  rafId = requestAnimationFrame(tickAnimation);
}

function startStageLoop() {
  if (rafId) cancelAnimationFrame(rafId);
  frameStartedAt = Date.now();
  rafId = requestAnimationFrame(tickAnimation);
}

function jumpToFrame(idx) {
  currentFrameIdx = ((idx % TIMELINE.length) + TIMELINE.length) % TIMELINE.length;
  frameStartedAt = Date.now();
  renderHeroStage();
}

function renderFeatureInspector() {
  document.querySelectorAll('[data-feature-idx]').forEach(btn => {
    btn.setAttribute('aria-selected', String(Number(btn.dataset.featureIdx) === currentFeatureIdx));
  });
  const pane = document.getElementById('feature-inspector-pane');
  if (!pane) return;
  const zh = currentLang === 'zh';

  const templates = [
    `
      <div class="feature-visual-box">
        <div class="feature-visual-bar">
          <span>MV3 EXTENSION · SILENT SYNC</span>
          <span style="color:var(--green-text)">SHA-256 DELTA</span>
        </div>
        <div class="feature-visual-content">
          <div class="ext-popup-mock">
            <div class="ext-popup-top">
              <span>ditto</span>
              <span class="status-pill">${zh ? '已连接' : 'Connected'}</span>
              <span style="margin-left:auto;font-size:11px;color:var(--muted)">${zh ? '观测页 ↗' : 'Console ↗'}</span>
            </div>
            <div class="ext-popup-body">
              <div class="ext-endpoint-row">
                <span class="agent-dot codex"></span>
                <span style="flex:1">http://127.0.0.1:3217</span>
                <span style="color:var(--muted)">${zh ? '切换' : 'Switch'}</span>
              </div>
              <div class="ext-exclude-box">
                <div style="display:flex;justify-content:space-between;color:var(--fg-soft)">
                  <span>▾ ${zh ? '排除站点' : 'Excluded Sites'}</span>
                  <span class="agent-chip">3</span>
                </div>
                <div class="ext-exclude-textarea">*.bank.com<br>alipay.com<br>personal-mail.com</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
    `
      <div class="feature-visual-box">
        <div class="feature-visual-bar">
          <span>PER-AGENT LEASES · --tab &lt;id&gt;</span>
          <span style="color:var(--blue-text)">tabs.json</span>
        </div>
        <div class="feature-visual-content">
          <div class="term-cmd-box">
            <div class="dim"># Claude Code</div>
            <div><span class="prompt">$</span> ditto open "https://staging.acme.io" → <span class="hl">a19f02bc</span></div>
            <div style="margin-top:8px" class="dim"># Codex (running in parallel)</div>
            <div><span class="prompt">$</span> ditto open "http://localhost:3000"  → <span class="hl">f83d91c4</span></div>
            <div style="margin-top:8px"><span class="prompt">$</span> ditto click @e2 --tab a19f02bc &amp; ditto fill @e5 "DE" --tab f83d91c4</div>
          </div>
        </div>
      </div>
    `,
    `
      <div class="feature-visual-box">
        <div class="feature-visual-bar">
          <span>DUAL ENGINE · WATCH-AWARE</span>
          <span style="color:var(--green-text)">0 KB/s UNWATCHED</span>
        </div>
        <div class="feature-visual-content">
          <div class="stage-card">
            <div class="stage-card-head">
              <span class="stage-card-title">rrweb DOM</span>
              <span class="status-pill">&lt; 5 KB/s</span>
            </div>
            <p style="margin:0;font-size:12px;color:var(--muted)">${zh ? '矢量锐利文字，支持三击整段选中与 Cmd/Ctrl+C 复制。' : 'Sharp vector text with triple-click select and Cmd/Ctrl+C copy.'}</p>
          </div>
          <div class="stage-card" style="border-color:var(--blue-border)">
            <div class="stage-card-head">
              <span class="stage-card-title">Direct Screencast</span>
              <span class="status-pill blue">Retina 2x · PNG</span>
            </div>
            <p style="margin:0;font-size:12px;color:var(--muted)">${zh ? '四档画质与 Retina 2x，完整呈现跨域 iframe、Canvas 与验证码。' : '4 quality presets + Retina 2x for cross-origin iframes and Canvas.'}</p>
          </div>
        </div>
      </div>
    `,
    `
      <div class="feature-visual-box">
        <div class="feature-visual-bar">
          <span>EXCLUSIVE CONTROL · FAST-PATH CDP</span>
          <span style="color:#fcd34d">0MS INPUT</span>
        </div>
        <div class="feature-visual-content">
          <div class="term-cmd-box">
            <div>1. ${zh ? '一键接管独占租约' : '1-click exclusive control lease'}</div>
            <div>2. ${zh ? '触控板高速滚轮合并直通 CDP' : 'Coalesced 0ms trackpad wheel scrolling'}</div>
            <div>3. ${zh ? '支持中文输入法与剪贴板快捷键' : 'Full IME composition & clipboard shortcuts'}</div>
            <div>4. ${zh ? '释放后 Agent 在同一页面无缝继续' : 'Release lease — agent resumes in place'}</div>
          </div>
        </div>
      </div>
    `,
    `
      <div class="feature-visual-box">
        <div class="feature-visual-bar">
          <span>~/.local/bin/ditto</span>
          <span style="color:var(--blue-text)">SHADOW DOM + IFRAME</span>
        </div>
        <div class="feature-visual-content">
          <div class="term-cmd-box">
            <div><span class="prompt">$</span> ditto snapshot --tab e28c2282</div>
            <div>  <span class="hl">@e1</span> [input "Promo"] (#shadow-root)</div>
            <div>  <span class="hl">@e2</span> [button "Apply"]</div>
            <div>  <span class="hl">@e3</span> [select "Country"] (iframe#billing)</div>
            <div style="margin-top:6px"><span class="prompt">$</span> ditto fill @e1 "EU20" --tab e28c2282</div>
            <div><span class="prompt">$</span> ditto click @e2 --tab e28c2282</div>
          </div>
        </div>
      </div>
    `,
    `
      <div class="feature-visual-box">
        <div class="feature-visual-bar">
          <span>CONSOLE REPL + NETWORK</span>
          <span style="color:var(--green-text)">WEB &amp; CLI</span>
        </div>
        <div class="feature-visual-content">
          <div class="term-cmd-box">
            <div style="color:#f87171">✕ 500 GET /api/cart/shipping (38ms)</div>
            <div style="margin-top:6px"><span style="color:var(--blue-text)">&gt;</span> await window.__STORE__.getState().cart</div>
            <div style="color:var(--green-text)">▾ { items: Array(2), currency: "EUR" }</div>
            <div style="margin-top:8px"><span class="prompt">$</span> ditto console --tab e28c2282</div>
            <div><span class="prompt">$</span> ditto network --tab e28c2282</div>
          </div>
        </div>
      </div>
    `,
  ];

  pane.innerHTML = templates[currentFeatureIdx] || templates[0];
}

function applyLanguage(lang) {
  currentLang = lang === 'zh' ? 'zh' : 'en';
  document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
  document.title = t('title');

  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.langBtn === currentLang));
  });

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = I18N[currentLang]?.[key];
    if (typeof val === 'string') el.textContent = val;
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    const val = I18N[currentLang]?.[key];
    if (typeof val === 'string') el.innerHTML = val;
  });

  renderHeroStage();
  renderFeatureInspector();
}

document.querySelectorAll('[data-lang-btn]').forEach(btn => {
  btn.addEventListener('click', () => {
    const next = btn.dataset.langBtn;
    try { localStorage.setItem('ditto-site-lang', next); } catch { /* ignore */ }
    applyLanguage(next);
  });
});

document.querySelectorAll('[data-copy-prompt]').forEach(btn => {
  let timer = null;
  btn.addEventListener('click', async () => {
    const text = t('installBox.cmdAgent');
    const label = btn.querySelector('[data-copy-label]');
    try {
      await navigator.clipboard.writeText(text);
      btn.dataset.copied = 'true';
      if (label) label.textContent = t('installBox.copied');
      clearTimeout(timer);
      timer = setTimeout(() => {
        delete btn.dataset.copied;
        if (label) label.textContent = t('installBox.copy');
      }, 2000);
    } catch { /* clipboard unavailable */ }
  });
});

document.getElementById('mock-overview-btn')?.addEventListener('click', () => {
  jumpToFrame(currentFrameIdx === 7 ? 0 : 7);
});

const featureBtns = [...document.querySelectorAll('[data-feature-idx]')];
featureBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    currentFeatureIdx = Number(btn.dataset.featureIdx) || 0;
    renderFeatureInspector();
  });
  btn.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      currentFeatureIdx = (currentFeatureIdx + 1) % featureBtns.length;
      featureBtns[currentFeatureIdx]?.focus();
      renderFeatureInspector();
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      currentFeatureIdx = (currentFeatureIdx - 1 + featureBtns.length) % featureBtns.length;
      featureBtns[currentFeatureIdx]?.focus();
      renderFeatureInspector();
    }
  });
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('js-ready');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

applyLanguage(detectInitialLang());
startStageLoop();
