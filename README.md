# dsh-theme-claude-code

DeepSeek Harness 的暖色主题。保留原生名称、图标、模型名称、欢迎文案和侧栏布局。

- 跟随 DSH 的明暗设置，浅色用米白纸底，深色用暖炭底，两者都用赤陶橙强调色。
- 调整字体、圆角和选区颜色，在输入框左侧显示 `>`，保留绿色光标。
- 运行时显示动态点阵，根据思考、搜索、写入、读取、代码和默认状态切换动画。

## 安装

克隆仓库后，在 DSH 插件管理器中选择「从目录安装」，选中包含 `package.json` 的目录，刷新或重新打开窗口。

```sh
git clone https://github.com/urlyy/dsh-theme-claude-code.git
```

从旧版升级时建议重开窗口，清除旧版对页面的临时修改。插件不再读取或写入旧版的明暗模式和模拟订阅偏好。

## 开发

`client.js` 由宿主直接加载，无需构建。运行 `npm run check` 检查语法。

## 许可

[MIT](LICENSE) · 点阵动画改编自 [corner-dots](https://github.com/sentacraft/corner-dots)，详见[第三方许可](THIRD-PARTY-NOTICES.md)。

## 字体

插件内嵌 WOFF2 字体，运行时无需联网。界面使用 DM Sans 和 Noto Sans SC，回复正文使用 Source Serif 4 和 Noto Serif SC，代码与输入区使用 IBM Plex Mono，中文回退到内嵌的 Noto Sans SC。字体为开源近似方案。见[排版示例](type-preview.png)和[字体许可](font-licenses/)。
