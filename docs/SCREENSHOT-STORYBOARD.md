# dsh-chartforge 市场实拍分镜草案（1440×900）

> 遵循零占位图红线：本文件仅用于规划实拍素材，在真实 `1440×900` 脱敏 PNG 落盘前，不在 11 语 README 中嵌入 `<img>` 标签。

## 计划拍摄 3 图清单（目标目录：`C:\dshcap\dsh-chartforge\`）

1. **`01-mermaid-svg-render.png`（主图：零 Chromium 确定性 Mermaid 渲染）**
   - 场景：调用 `diagram_render_mermaid` 渲染中文系统架构图，展示确定性 SVG 输出与中文字体回退效果。
   - 脱敏检查：仅使用合成服务名与相对输出路径。
2. **`02-chart-and-png-export.png`（统计图渲染与 PNG 导出）**
   - 场景：展示 `diagram_render_chart` 生成的柱状/折线图及 `diagram_export_png` 导出的高分辨率 PNG 摘要。
   - 脱敏检查：使用合成季度指标样例数据。
3. **`03-svg-xss-lint.png`（SVG 排版与 XSS 安全检查）**
   - 场景：展示 `diagram_lint_svg` 拦截 `<script>` / 外链图片 XSS 风险及缺失 `viewBox` 告警的检查结果。
   - 脱敏检查：确认无本机绝对用户名路径。

## 本机采集与验收备忘

- 输出目录：`C:\dshcap\dsh-chartforge\`，分辨率固定 `1440×900` PNG。
- 实拍并人工核验无敏感信息后，再统一回填至仓库 `docs/assets/` 及 11 语 README。
