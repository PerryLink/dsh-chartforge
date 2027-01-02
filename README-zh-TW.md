<div align="center">

# dsh-chartforge

**面向 DSH 的零網路、無 Chromium 圖表與架構圖產生外掛：確定性渲染 Mermaid 流程圖與統計圖表 SVG，內建 SVG 安全稽核、CJK 字體回退與高解析度 PNG 匯出**

> 適配 Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-diagram-forge`

[简体中文](README.md) · [English](README-en.md) · **繁體中文** · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## 核心特性

- **零 Chromium 確定性 Mermaid 與統計圖渲染**：透過 `diagram_render_mermaid` 與 `diagram_render_chart` 於本機離線產生可重現的架構圖、流程圖與柱狀／折線統計圖 SVG。
- **SVG 安全與版面靜態稽核**：透過 `diagram_lint_svg` 掃描 `<script>` 與外連圖片 XSS 風險、座標重疊及缺失 `viewBox`。
- **自動 CJK 字體回退注入**：啟用 `enforceCjkFontFallback` 時自動注入 `Noto Sans CJK SC` / `Microsoft YaHei` 回退鏈，避免中文標籤出現方塊亂碼。
- **高解析度 PNG 匯出與文件協同**：透過 `diagram_export_png` 將通過稽核的 SVG 匯出為高解析度 PNG，供 `dsh-officegen` 文件直接嵌入。

## 快速開始

將外掛安裝到你的 DSH Profile：

```bash
dsh plugin --profile <name> add dsh-chartforge
```

在 DSH 對話中先以 `diagram_render_mermaid` 或 `diagram_render_chart` 產生 SVG，再以 `diagram_lint_svg` 驗證，最後依需要透過 `diagram_export_png` 匯出 PNG。

## 工具清單

| 工具名稱 | 權限邊界 | 說明 |
| :--- | :--- | :--- |
| `diagram_render_mermaid` | 本機隔離目錄寫入 | 零 Chromium 確定性渲染 Mermaid 架構圖與流程圖 SVG |
| `diagram_render_chart` | 本機隔離目錄寫入 | 確定性渲染柱狀圖、折線圖等統計圖表 SVG |
| `diagram_lint_svg` | 本機唯讀 | 掃描 SVG 的 `<script>`／外連圖片 XSS 風險、座標重疊與缺失 `viewBox` |
| `diagram_export_png` | 本機隔離目錄寫入 | 將已驗證的 SVG 匯出為高解析度 PNG 供 `dsh-officegen` 嵌入 |

## 配置說明

| 鍵 | 類型 | 預設值 | 說明 |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | 是否啟用 `dsh-chartforge` 外掛與圖表工具 |
| `enforceCjkFontFallback` | `boolean` | `true` | 自動注入 `Noto Sans CJK SC` / `Microsoft YaHei` 中文字體回退鏈 |
| `maxSummaryBytes` | `number` | `8192` | 回傳給 Agent 的結構化摘要最大位元組數上限 |

## 安全與隔離邊界

- **宣告 `network:none`**：所有渲染、稽核與匯出流程完全離線執行，不載入遠端字體或外連圖片。
- **SVG XSS 靜態防線**：於嵌入或預覽前先攔截 `<script>` 與外部參照。
- **隔離輸出與摘要上限**：僅寫入隔離目錄，並受 `maxSummaryBytes` 約束。

## 更多文檔與許可

- 市場展示文案：[docs/MARKET-zh.md](docs/MARKET-zh.md) · [docs/MARKET-en.md](docs/MARKET-en.md)
- 截圖分鏡與驗收規範：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 授權條款：[LICENSE](LICENSE)
