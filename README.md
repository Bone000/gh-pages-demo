# gh-pages-demo

一个部署在 GitHub Pages 上的静态网站 Demo。

🌐 **在线访问**：https://Bone000.github.io/gh-pages-demo/

## 本地预览

直接用浏览器打开 `index.html`，或启动一个本地服务器：

```bash
python -m http.server 8000
# 然后访问 http://localhost:8000
```

## 它是如何自动部署的？

`.github/workflows/deploy.yml` 中定义了一个 GitHub Actions 工作流：

1. 每次向 `main` 分支 `push` 代码时自动触发（也可在 Actions 页面手动触发）
2. 检出代码 → 配置 Pages → 上传当前目录作为构建产物 → 发布到 GitHub Pages
3. 发布完成后网站自动更新，通常 1 分钟以内

## 如何改成自己的网站？

1. Fork 本仓库（或下载代码推送到你自己的新仓库）
2. 修改 `index.html` / `styles.css` / `script.js` 为你自己的内容
3. 在仓库 **Settings → Pages → Build and deployment** 中，把 Source 设为 **GitHub Actions**
4. `push` 到 `main` 分支，等待 Actions 跑完即可

> 访问地址格式为：`https://<用户名>.github.io/<仓库名>/`
