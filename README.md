# 墨笺插件市场

这里维护墨笺 Markdown 的公开插件目录和插件源码。应用内打开「插件市场 → 在线市场」即可安装。也可从市场网页下载插件包，然后在应用的「已安装」页面选择「从文件安装」。[市场网页](https://lw5959.github.io/inkletter-plugin-market/) · [目录 JSON](https://lw5959.github.io/inkletter-plugin-market/index.json) · [墨笺 Markdown](https://github.com/Lw5959/inkletter-markdown)

## 提交插件

把插件包、对应源码、许可证和构建说明放在 `examples/plugins/`，通过 Pull Request 提交。更新沿用同一个插件 ID，并递增语义版本号。支持的接口和本地试用方法见 [插件开发指南](docs/plugins.md)。

运行以下命令会重建目录和内容寻址的插件包。GitHub Pages 从 `main` 分支的 `docs/` 发布。[发布说明](docs/plugin-market.md)

```sh
pnpm plugin:market examples/plugins docs
python3 -m http.server 8750 --bind 127.0.0.1 --directory docs
```
