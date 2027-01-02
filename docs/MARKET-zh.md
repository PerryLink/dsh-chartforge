# dsh-chartforge — 零 Chromium 确定性图表引擎

## 为什么需要它

在无浏览器或受限内网环境中渲染架构图与统计图表，往往因依赖无头 Chromium 导致部署沉重、中文字体缺失变方块，甚至引入 SVG `<script>` 或外链图片 XSS 风险。`dsh-chartforge` 以零 Chromium 依赖的确定性方式渲染 Mermaid 与统计图表 SVG/PNG，内置中文字体回退栈与 SVG 排版/安全检查，并可无缝嵌入 `dsh-officegen` 文档。

## 核心能力

- **零 Chromium Mermaid 与统计图渲染**：`diagram_render_mermaid` 与 `diagram_render_chart` 离线确定性生成高清架构图、流程图、柱状图与折线图 SVG。
- **强制中文字体回退栈**：开启 `enforceCjkFontFallback` 后自动注入 `Noto Sans CJK SC` / `Microsoft YaHei` 字体回退，避免中文乱码或豆腐块。
- **SVG 排版与 XSS 安全扫描（`diagram_lint_svg`）**：拦截 `<script>` 标签与外链图片 XSS 风险，同时检测坐标重叠与缺失 `viewBox`。
- **高分辨率 PNG 导出（`diagram_export_png`）**：将校验通过的 SVG 导出为高分辨率 PNG，直接用于报告配图与 `dsh-officegen` 交付件。

## 安全与边界

- **完全离线运行**：`network:none`，无头浏览器零依赖，不外发任何图表数据。
- **有界摘要输出**：工具返回受 `maxSummaryBytes`（默认 `8192` 字节）约束（G8）。
- **兼容范围**：适配 Digital Staff Hub (DSH) `0.3.x / 0.4.x` 与 Node `^24.22.3 || >=26.13.1`。

## 快速安装

```bash
dsh plugin --profile <name> add dsh-chartforge
```

更多配置细节见 [docs/configuration.md](configuration.md)。
