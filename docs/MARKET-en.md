# dsh-chartforge — Zero-Chromium Deterministic Diagram & Chart Forge

## Why It Matters

Rendering diagrams and statistical charts without a headless browser often suffers from heavy Chromium installs, broken CJK glyphs, or unverified SVG markup carrying `<script>` and external-image XSS risks. `dsh-chartforge` deterministically generates Mermaid and chart SVG/PNG assets with zero Chromium dependency, enforces CJK font fallbacks, lints SVG safety and layout, and embeds cleanly into `dsh-officegen` documents.

## Key Capabilities

- **Zero-Chromium Mermaid & Chart Rendering**: `diagram_render_mermaid` and `diagram_render_chart` deterministically render architecture diagrams, flowcharts, bar charts, and line charts offline.
- **Enforced CJK Font Fallback**: With `enforceCjkFontFallback: true`, injects `Noto Sans CJK SC` / `Microsoft YaHei` fallback stacks to prevent missing CJK glyphs.
- **SVG Layout & XSS Linting (`diagram_lint_svg`)**: Flags `<script>` tags, external image XSS vectors, overlapping coordinates, and missing `viewBox` attributes.
- **High-Resolution PNG Export (`diagram_export_png`)**: Exports verified SVGs to crisp PNGs ready for technical reports and `dsh-officegen` decks or docs.

## Security Boundary

- **Strictly Offline**: Runs with `network:none` and zero headless browser dependencies.
- **Bounded Output Budget**: Caps model-facing summaries at `maxSummaryBytes` (default `8192` bytes, G8).
- **Compatibility**: Built for Digital Staff Hub (DSH) `0.3.x / 0.4.x` and Node `^24.22.3 || >=26.13.1`.

## Quick Install

```bash
dsh plugin --profile <name> add dsh-chartforge
```

See [docs/configuration.md](configuration.md) for full configuration details.
