# dsh-chartforge（零 Chromium 确定性图表与架构图）

> **npm 包名**：`dsh-chartforge` · **Cordis Row ID**：`perrylink-diagram-forge` · **Wave 3 (P2)**

## 能力边界与安全模型
- 零无头浏览器依赖（G4），确定性输出含中文字体回退栈（`Noto Sans CJK SC` / `Microsoft YaHei`）的高清 SVG。
- `diagram_lint_svg` 自动拦截 `<script>` / 外链图片 XSS、检测坐标重叠与缺失 `viewBox`。

## 工具清单（4 个）
`diagram_render_mermaid` · `diagram_render_chart` · `diagram_lint_svg` · `diagram_export_png`
