# Ditto Official Website (`site/`)

Zero-build static landing page for **Ditto** (English + 简体中文 instant switch), deployed directly from `./site` to **GitHub Pages** with custom domain support.

## 1. Local Preview (本地预览)

No build step or dependencies required — serve `./site` with any static HTTP server:

```bash
python3 -m http.server 8080 -d site
# Open http://127.0.0.1:8080  (or ?lang=zh / ?lang=en)
```

## 2. GitHub Pages + Custom Domain Setup (GitHub Pages 与自定义域名配置)

1. **开启 GitHub Actions 部署源**：
   打开 GitHub 仓库 `Settings` → 左侧 **`Pages`** → 在 **Build and deployment** 下将 **Source** 切换为 **`GitHub Actions`**。
   *(首次开启后，可在仓库 `Actions` → `Deploy Website to GitHub Pages` 点击 **Run workflow** 手动触发一次，后续每次修改 `site/` 推送到 `main` 都会自动发布。)*

2. **绑定自定义域名 (Custom Domain)**：
   - **子域名**（如 `ditto.yourdomain.com`）：在域名 DNS 服务商添加一条 `CNAME` 记录指向 `<你的GitHub用户名>.github.io`（例如 `zonghow.github.io`）。
   - **根域名 / Apex 域名**（如 `yourdomain.com`）：在域名 DNS 服务商添加 4 条 `A` 记录指向 GitHub Pages 官方 IP：
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - 回到 GitHub 仓库 `Settings → Pages → Custom domain`，填入你的域名并点击 **Save**，等待 DNS 校验通过后勾选 **Enforce HTTPS**。
   - *(可选)* 你也可以将你的域名写入 `site/CNAME`（单行纯文本，如 `getditto.dev`）提交到仓库。
