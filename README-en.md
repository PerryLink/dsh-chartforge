# dsh-chartforge

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[中文](README.md)

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Zero-Chromium deterministic SVG/PNG diagram forge
<!-- automd:compat -->

## Overview

`dsh-chartforge` is an offline DeepSeek Harness plugin for deterministic diagram and chart generation. Without requiring Chromium or any headless browser, it outputs crisp SVG with built-in CJK font fallback (`Noto Sans CJK SC` / `Microsoft YaHei`), validates layout and XSS safety via `diagram_lint_svg`, and exports PNGs ready to embed into `dsh-officegen` deliverables.

## Quick Start

1. Install the plugin:

```bash
dsh plugin --profile <profile> add dsh-chartforge
```

2. Mount `cordis.patch.yml` in your profile:

```yaml
- insert:
    - id: perrylink-diagram-forge
      name: 'dsh-chartforge'
      config:
        enabled: true
        enforceCjkFontFallback: true
        maxSummaryBytes: 8192
```

3. Try a first prompt in chat: `Use diagram_render_mermaid to render a 3-tier system architecture SVG, then validate it with diagram_lint_svg`. Use `diagram_render_chart` for statistical charts and `diagram_export_png` for bitmap exports.

## Core Capabilities

- **Zero-Chromium deterministic rendering**: Produces reproducible SVG diagrams and charts locally without downloading a headless browser binary.
- **Built-in CJK font fallback**: Enables `enforceCjkFontFallback: true` by default to inject `Noto Sans CJK SC` and `Microsoft YaHei` stacks cleanly.
- **SVG security & layout linting (`diagram_lint_svg`)**: Blocks `<script>` and remote-image XSS vectors while flagging overlapping bounding boxes and missing `viewBox` attributes.
- **Seamless `dsh-officegen` handoff**: Exports crisp PNG images via `diagram_export_png` for direct embedding into PPTX, DOCX, and PDF decks.

## How It Works

1. Accepts diagram definitions or structured chart datasets and renders deterministic SVG locally with explicit `viewBox` and CJK font stacks.
2. `diagram_lint_svg` audits the output for XSS vectors, external image links, and coordinate overlaps.
3. `diagram_export_png` rasterizes verified SVGs to PNG when bitmap embedding is needed.

## Commands, Tools & UI

This plugin registers 4 tools and provides no standalone web UI or CLI subcommands:

| Tool | Access | Purpose |
| :--- | :--- | :--- |
| `diagram_render_mermaid` | Local write | Deterministically render flow and architecture diagrams to SVG |
| `diagram_render_chart` | Local write | Deterministically render statistical charts to SVG |
| `diagram_lint_svg` | Local read | Detect `<script>`/external-image XSS, overlapping coordinates, and missing `viewBox` |
| `diagram_export_png` | Local write | Export verified SVGs to high-resolution PNG |

## Configuration

Key options: `enabled`, `enforceCjkFontFallback` (default `true`), and `maxSummaryBytes` (default `8192`).

See [Configuration & Tool Reference](docs/configuration.md) for full details.

## Security Boundaries, Permissions & Known Limitations

- **Declared permissions**: `filesystem:write`, `network:none`.
- **Fully offline**: Never fetches remote fonts or remote images during rendering.
- **Static SVG safety gate**: `diagram_lint_svg` rejects embedded `<script>`, event handlers, and external `<image>` URLs before downstream embedding.

## Compatibility

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**: `>=24.9.0 <25 || >=26.13.1`
- **Package manager**: `pnpm@11.28.5`

## Extensions & Advanced Usage

- **Pair with `dsh-officegen`**: Generate and lint diagrams in `dsh-chartforge`, then embed the resulting PNG/SVG into PPTX or DOCX documents built by `dsh-officegen`.
- **Custom font stacks**: Set `enforceCjkFontFallback: false` when rendering English-only charts in environments with bespoke brand fonts.

## FAQ

**Why not render charts with Puppeteer or Playwright?**
Headless browsers add hundreds of megabytes of dependencies, break frequently in offline/CI environments, and produce inconsistent cross-platform font metrics. Deterministic local SVG rendering avoids all three issues.

**How should I fix coordinate-overlap warnings from `diagram_lint_svg`?**
Shorten verbose node labels or widen the requested canvas dimensions and re-render.

## Ecosystem & Interoperability

`dsh-chartforge` is part of the [PerryLink](https://github.com/PerryLink) DeepSeek Harness plugin family and integrates directly with `dsh-officegen` for pure-JS office document authoring.

## Development & License

Run the full local verification suite (typecheck, tests, and G1–G8 static gate):

```bash
pnpm run check
```

Licensed under [Apache-2.0](LICENSE).

<!-- automd:footer -->
