<div align="center">

# dsh-chartforge

**面向 DSH 的零网络、无 Chromium 图表与架构图生成插件：确定性渲染 Mermaid 流程图与统计图表 SVG，内置 SVG 安全审计、CJK 字体回退与高分辨率 PNG 导出**

> 适配 Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-diagram-forge`

**简体中文** · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## 核心特性

- **零 Chromium 确定性 Mermaid 与统计图渲染**：通过 `diagram_render_mermaid` 与 `diagram_render_chart` 在本地离线生成可复现的架构图、流程图与柱状/折线统计图 SVG，无需无头浏览器依赖。
- **SVG 安全与版面静态审计**：通过 `diagram_lint_svg` 扫描 `<script>` 与外链图片等 XSS 风险、坐标重叠及缺失 `viewBox` 问题。
- **自动 CJK 字体回退注入**：启用 `enforceCjkFontFallback` 时自动注入 `Noto Sans CJK SC` / `Microsoft YaHei` 回退链，防止中文标签出现方块乱码。
- **高分辨率 PNG 导出与文档协同**：通过 `diagram_export_png` 将通过审计的 SVG 导出为高分辨率 PNG，便于直接嵌入 `dsh-officegen` 生成的 PPTX / DOCX / PDF 文档。

## 快速开始

将插件安装到你的 DSH Profile：

```bash
dsh plugin --profile <name> add dsh-chartforge
```

在 DSH 对话中先调用 `diagram_render_mermaid` 或 `diagram_render_chart` 生成 SVG，再以 `diagram_lint_svg` 执行安全与坐标审计，必要时调用 `diagram_export_png` 导出 PNG 资源。

## 工具清单

| 工具名称 | 权限边界 | 说明 |
| :--- | :--- | :--- |
| `diagram_render_mermaid` | 本地隔离目录写入 | 零 Chromium 确定性渲染 Mermaid 架构图与流程图 SVG |
| `diagram_render_chart` | 本地隔离目录写入 | 确定性渲染柱状图、折线图等统计图表 SVG |
| `diagram_lint_svg` | 本地只读 | 扫描 SVG 的 `<script>`/外链图片 XSS 风险、坐标重叠与缺失 `viewBox` |
| `diagram_export_png` | 本地隔离目录写入 | 将已校验的 SVG 导出为高分辨率 PNG，供 `dsh-officegen` 嵌入 |

## 配置说明

| 键 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | 是否启用 `dsh-chartforge` 插件与图表生成工具 |
| `enforceCjkFontFallback` | `boolean` | `true` | 自动注入 `Noto Sans CJK SC` / `Microsoft YaHei` 中文字体回退链 |
| `maxSummaryBytes` | `number` | `8192` | 返回给 Agent 的结构化摘要最大字节数上限 |

## 安全与隔离边界

- **声明 `network:none`**：全部渲染、审计与导出管线完全离线运行，不拉取远程字体、外链图片或第三方 CDN 资源。
- **SVG XSS 静态防线**：默认审计 `<script>`、事件属性与外链引用，降低下游预览器与文档引擎的风险。
- **输出边界与截断**：仅写入隔离输出目录，并通过 `maxSummaryBytes` 限制返回体积。

## 更多文档与许可

- 市场展示文案：[docs/MARKET-zh.md](docs/MARKET-zh.md) · [docs/MARKET-en.md](docs/MARKET-en.md)
- 截图分镜与验收规范：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 许可协议：[LICENSE](LICENSE)
