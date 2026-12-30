# dsh-chartforge

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[English](README-en.md)

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node `^24.22.3 || >=26.13.1` · 零 Chromium 确定性图表与架构图插件
<!-- /automd:compat -->


### 装完后第一句试试

> 用 `diagram_render_mermaid` 绘制一张三层系统架构图 SVG，再用 `diagram_lint_svg` 检查排版与安全。

## 简介

`dsh-chartforge`是面向确定性图表与架构图生成的 DeepSeek Harness 纯离线插件。插件不依赖 Chromium 或无头浏览器，确定性输出内置中文字体回退栈（`Noto Sans CJK SC` / `Microsoft YaHei`）的高清 SVG，提供 SVG 安全与布局静态检查（`diagram_lint_svg`），并支持导出 PNG 无缝嵌入 `dsh-officegen` 生成的 PPTX/DOCX/PDF 文档。

## 快速上手

1. 安装插件：

```bash
dsh plugin --profile <profile> add dsh-chartforge
```

2. 在 Profile 中挂载 `cordis.patch.yml`：

```yaml
- insert:
    - id: perrylink-diagram-forge
      name: 'dsh-chartforge'
      config:
        enabled: true
        enforceCjkFontFallback: true
        maxSummaryBytes: 8192
```

3. 安装后在对话中直接试一句：`用 diagram_render_mermaid 绘制一张三层系统架构图 SVG，再用 diagram_lint_svg 检查排版与安全`。需要统计图或位图导出时可调用 `diagram_render_chart` 与 `diagram_export_png`。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **零 Chromium 确定性渲染**：无需下载数百 MB 无头浏览器，纯离线确定性生成可复现的 SVG 架构图与统计图表。
- **内置 CJK 字体回退栈**：默认启用 `enforceCjkFontFallback: true`，自动补齐 `Noto Sans CJK SC`、`Microsoft YaHei` 等中文字体栈。
- **SVG 安全与布局 Linter（`diagram_lint_svg`）**：自动拦截 `<script>` 与外链图片 XSS 风险，检测元素坐标重叠与缺失 `viewBox`。
- **与办公文档生成无缝衔接**：通过 `diagram_export_png` 导出清晰位图，直接供 `dsh-officegen` 嵌入汇报材料。

## 工作原理

1. 接收结构化图表数据或流程图定义，在本地内存中按确定性布局引擎生成带 `viewBox` 与 CJK 字体回退栈的 SVG。
2. `diagram_lint_svg` 对生成的 SVG 执行静态安全与几何规则检查，拦截脚本注入、外链图片和重叠坐标。
3. 如需嵌入静态文档，由 `diagram_export_png` 输出目标分辨率 PNG 文件。

## 命令、工具与界面

插件注册 4 个工具，无独立 Web UI 或 CLI 子命令：

| 工具名 | 权限 | 用途 |
| :--- | :--- | :--- |
| `diagram_render_mermaid` | 本地写入 | 确定性渲染流程图与架构图 SVG |
| `diagram_render_chart` | 本地写入 | 确定性渲染统计图表 SVG |
| `diagram_lint_svg` | 本地只读 | 检查 `<script>`/外链图片 XSS、坐标重叠与缺失 `viewBox` |
| `diagram_export_png` | 本地写入 | 将 SVG 导出为高分辨率 PNG |

## 配置

常用配置项：`enabled`、`enforceCjkFontFallback`（默认 `true`）、`maxSummaryBytes`（默认 `8192`）。

完整配置与工具参考见 [配置与工具参考](docs/configuration.md)。

## 安全边界、权限与已知限制

- **声明权限**：`filesystem:write`、`network:none`。
- **纯离线零外联**：全程本地渲染，拒绝加载任何远程字体或外部图片资源。
- **静态安全门禁**：`diagram_lint_svg` 会直接标记 `<script>`、事件处理器与外链 `<image>`，防止不安全 SVG 流入下游文档。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **包管理器**：`pnpm@11.28.5`

## 扩展与进阶

- **与 `dsh-officegen` 联动出图**：先由 `dsh-chartforge` 生成并校验 SVG/PNG，再传给 `dsh-officegen` 的 `office_create_pptx` 或 `office_create_docx` 插入正文。
- **自定义字体回退策略**：如仅输出纯英文图表且目标环境自带自定义字体，可在配置中将 `enforceCjkFontFallback` 设为 `false`。

## FAQ

**为什么不直接用 Puppeteer 或 Playwright 截图渲染图表？**
无头浏览器体积庞大、跨平台字体环境差异大，且容易在受限网络或 CI 环境中安装失败；零 Chromium 确定性渲染可保证同一输入在 Windows/macOS/Linux 上输出一致的矢量图。

**`diagram_lint_svg` 提示坐标重叠怎么处理？**
根据返回的节点坐标与冲突提示，精简过长标签或调整图表宽高参数后重新渲染。

## 生态与互操作

`dsh-chartforge` 属于 [PerryLink](https://github.com/PerryLink) 维护的 DeepSeek Harness 插件家族，与 `dsh-officegen`（纯 JS 办公文档生成）原生协同。

## 开发与许可证

本地全量验证（类型检查、单元测试与 G1–G8 静态门禁）：

```bash
pnpm run check
```

本项目基于 [Apache-2.0](LICENSE) 许可证开源。

<!-- automd:footer -->
<!-- /automd:footer -->
