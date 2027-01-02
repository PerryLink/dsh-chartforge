<div align="center">

# dsh-chartforge

**DSH 向けオフライン・Chromium 不要の図表＆アーキテクチャ図生成プラグイン：Mermaid 図と統計チャート SVG を決定論的に描画し、SVG XSS 検査・CJK フォントフォールバック・高解像度 PNG 出力を提供**

> Digital Staff Hub (DSH) `0.3.x / 0.4.x` 対応 · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-diagram-forge`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · **日本語** · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## 主な機能

- **Chromium 不要の決定論的 Mermaid・統計チャート生成**：`diagram_render_mermaid` と `diagram_render_chart` により、ヘッドレスブラウザなしで再現性の高い SVG をローカル生成します。
- **SVG セキュリティ・レイアウト静的検査**：`diagram_lint_svg` が `<script>` や外部画像による XSS リスク、座標の重なり、`viewBox` 欠落を検出します。
- **CJK フォントフォールバック自動注入**：`enforceCjkFontFallback` 有効時に `Noto Sans CJK SC` / `Microsoft YaHei` を注入し、文字化けを防ぎます。
- **高解像度 PNG エクスポート**：検証済み SVG を `diagram_export_png` で高解像度 PNG に変換し、`dsh-officegen` の資料へ直接埋め込めます。

## クイックスタート

DSH プロファイルにプラグインをインストールします：

```bash
dsh plugin --profile <name> add dsh-chartforge
```

DSH セッション内で `diagram_render_mermaid` または `diagram_render_chart` を実行し、`diagram_lint_svg` で検査したうえで必要に応じて `diagram_export_png` で PNG を書き出します。

## ツール一覧

| ツール名 | 権限境界 | 説明 |
| :--- | :--- | :--- |
| `diagram_render_mermaid` | ローカル分離書き込み | Chromium 不要で決定論的な Mermaid アーキテクチャ／フローチャート SVG を生成 |
| `diagram_render_chart` | ローカル分離書き込み | 棒グラフ・折れ線グラフなどの統計チャート SVG を決定論的に生成 |
| `diagram_lint_svg` | ローカル読み取り専用 | SVG の `<script>`・外部画像 XSS リスク、座標重複、`viewBox` 欠落を検査 |
| `diagram_export_png` | ローカル分離書き込み | 検証済み SVG を `dsh-officegen` 埋め込み用の高解像度 PNG へ出力 |

## 設定

| キー | 型 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | `dsh-chartforge` プラグインツールの有効・無効を切り替え |
| `enforceCjkFontFallback` | `boolean` | `true` | `Noto Sans CJK SC` / `Microsoft YaHei` の CJK フォントフォールバックを注入 |
| `maxSummaryBytes` | `number` | `8192` | エージェントへ返す構造化サマリーの最大バイト数 |

## セキュリティと分離

- **`network:none` 宣言**：描画・検査・PNG 変換はすべてオフラインで完結し、外部フォントやリモート画像を取得しません。
- **SVG XSS 静的防御**：下流レンダラーへ渡す前に `<script>` や外部参照を検知します。
- **分離出力とサイズ制限**：分離ディレクトリ内のみへ書き込み、`maxSummaryBytes` で応答サイズを制限します。

## ドキュメントとライセンス

- マーケット掲載文：[docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- スクリーンショット構成案：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- ライセンス：[LICENSE](LICENSE)
