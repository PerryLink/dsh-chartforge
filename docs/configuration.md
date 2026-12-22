# dsh-chartforge 配置与工具参考

本文件收录 `dsh-chartforge`（Cordis Row ID：`perrylink-diagram-forge`）的完整配置项、安全边界与 4 个工具说明。

## 插件配置（`cordis.patch.yml`）

```yaml
- insert:
    - id: perrylink-diagram-forge
      name: 'dsh-chartforge'
      config:
        enabled: true
        enforceCjkFontFallback: true
        maxSummaryBytes: 8192
```

| 键名 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | 是否启用本插件。 |
| `enforceCjkFontFallback` | `boolean` | `true` | 强制在生成的 SVG 中注入中文字体回退栈（`Noto Sans CJK SC` / `Microsoft YaHei`），避免中文乱码或方块字。 |
| `maxSummaryBytes` | `number` | `8192` | 单次工具返回摘要的最大字节数上限（G8）。 |

## 工具清单（4 个）

| 工具名 | 访问权限 | 说明 |
| :--- | :--- | :--- |
| `diagram_render_mermaid` | 本地写入 | 零无头浏览器依赖，将架构/流程定义确定性渲染为高清 SVG。 |
| `diagram_render_chart` | 本地写入 | 将结构化数据确定性渲染为柱状图、折线图等 SVG 统计图表。 |
| `diagram_lint_svg` | 本地只读 | 扫描 SVG 中的 `<script>` 与外链图片 XSS 风险，并检测坐标重叠与缺失 `viewBox`。 |
| `diagram_export_png` | 本地写入 | 将校验通过的 SVG 导出为高分辨率 PNG，便于直接嵌入 `dsh-officegen` 生成的办公文档。 |
