<div align="center">

# dsh-chartforge

**Zero-network, Chromium-free diagram and chart plugin for DSH: deterministic Mermaid architecture and statistical SVG rendering with SVG XSS linting, CJK font fallback, and high-res PNG export**

> Built for Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-diagram-forge`

[简体中文](README.md) · **English** · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## Key Features

- **Chromium-free deterministic Mermaid & statistical charts**: Render reproducible architecture diagrams, flowcharts, and bar/line SVGs locally via `diagram_render_mermaid` and `diagram_render_chart` without a headless browser.
- **Static SVG security & layout linting**: Scan SVGs with `diagram_lint_svg` for `<script>` or external-image XSS risks, overlapping coordinates, and missing `viewBox` attributes.
- **Automatic CJK font fallback**: When `enforceCjkFontFallback` is enabled, injects `Noto Sans CJK SC` / `Microsoft YaHei` fallbacks to prevent tofu glyphs in CJK labels.
- **High-resolution PNG export**: Export verified SVGs via `diagram_export_png` for direct embedding into `dsh-officegen` PPTX, DOCX, or PDF deliverables.

## Quick Start

Install the plugin into your DSH profile:

```bash
dsh plugin --profile <name> add dsh-chartforge
```

In a DSH session, render an SVG with `diagram_render_mermaid` or `diagram_render_chart`, validate it with `diagram_lint_svg`, and optionally call `diagram_export_png` to produce an embeddable PNG.

## Tool Reference

| Tool | Boundary | Description |
| :--- | :--- | :--- |
| `diagram_render_mermaid` | Local isolated write | Renders zero-Chromium deterministic Mermaid architecture/flowchart SVGs |
| `diagram_render_chart` | Local isolated write | Renders deterministic bar, line, and statistical chart SVGs |
| `diagram_lint_svg` | Local read-only | Scans SVGs for `<script>` / external-image XSS risks, overlaps, and missing `viewBox` |
| `diagram_export_png` | Local isolated write | Exports verified SVGs to high-resolution PNGs for `dsh-officegen` embedding |

## Configuration

| Key | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | Enables or disables the `dsh-chartforge` plugin tools |
| `enforceCjkFontFallback` | `boolean` | `true` | Injects `Noto Sans CJK SC` / `Microsoft YaHei` CJK font fallback chains |
| `maxSummaryBytes` | `number` | `8192` | Maximum byte size for structured summaries returned to the agent |

## Security & Isolation

- **Declared `network:none`**: Rendering, linting, and PNG export run completely offline without fetching remote fonts or external images.
- **Static SVG XSS guardrails**: Detects `<script>` elements and external references before downstream rendering or embedding.
- **Isolated output & bounded summaries**: Writes only to the isolated output directory and caps returned metadata via `maxSummaryBytes`.

## Documentation & License

- Market copy: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Screenshot storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- License: [LICENSE](LICENSE)
