import { createHash } from 'node:crypto'
import { writeFile } from 'node:fs/promises'
import path from 'node:path'
import {
  DEFAULT_DIAGRAM_FORGE_CONFIG,
  DiagramForgeError,
  type ChartSeriesPoint,
  type DiagramForgeConfig,
} from './contracts.js'
import { CJK_FONT_STACK, escapeXml, lintSvgContent, resolveSafeDiagramPath } from './guards.js'

const sha256 = (s: string) => createHash('sha256').update(s, 'utf8').digest('hex')

export class DiagramForgeEngine {
  readonly #config: DiagramForgeConfig
  readonly #outputDir: string

  constructor(config: Partial<DiagramForgeConfig> = {}) {
    this.#config = { ...DEFAULT_DIAGRAM_FORGE_CONFIG, ...config }
    const dshHome = process.env.DSH_HOME?.trim() || process.cwd()
    this.#outputDir = this.#config.outputDir ?? path.join(dshHome, 'dsh-chartforge', 'outputs')
  }

  async renderMermaid(mermaidCode: string, fileName = 'diagram.svg') {
    const edges = [...mermaidCode.matchAll(/([A-Za-z0-9_]+)(?:\["?([^"\]]+)"?\])?\s*-->\s*([A-Za-z0-9_]+)(?:\["?([^"\]]+)"?\])?/g)]
    const nodes = new Map<string, string>()
    for (const e of edges) {
      nodes.set(e[1]!, e[2] ?? e[1]!)
      nodes.set(e[3]!, e[4] ?? e[3]!)
    }
    if (nodes.size === 0) nodes.set('A', 'Diagram')
    const list = [...nodes.entries()]
    const width = Math.max(360, list.length * 180 + 40)
    const height = 160
    const rects = list.map(([id, label], idx) => {
      const x = 30 + idx * 180
      return `<rect x="${x}" y="52" width="130" height="52" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><text x="${x + 65}" y="83" text-anchor="middle" fill="#f8fafc" font-size="13" font-family="${CJK_FONT_STACK}">${escapeXml(label || id)}</text>`
    })
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}"><rect width="${width}" height="${height}" fill="#0b1020"/>${rects.join('')}</svg>`
    const lint = lintSvgContent(svg, this.#config.enforceCjkFontFallback)
    if (!lint.ok) throw new DiagramForgeError('E_SVG_LINT_FAILED', lint.issues.map((i) => i.message).join('; '))
    const outPath = await resolveSafeDiagramPath(this.#outputDir, fileName, '.svg')
    await writeFile(outPath, svg, 'utf8')
    return { path: outPath, sha256: sha256(svg), nodeCount: list.length, lint }
  }

  async renderChart(title: string, data: readonly ChartSeriesPoint[], fileName = 'chart.svg') {
    const maxVal = Math.max(1, ...data.map((d) => Math.abs(d.value)))
    const width = Math.max(420, data.length * 90 + 80)
    const height = 260
    const bars = data.map((pt, idx) => {
      const h = Math.round((Math.abs(pt.value) / maxVal) * 140)
      const x = 50 + idx * 90
      const y = 200 - h
      return `<rect x="${x}" y="${y}" width="48" height="${h}" rx="4" fill="#14b8a6"/><text x="${x + 24}" y="220" text-anchor="middle" fill="#e2e8f0" font-size="12" font-family="${CJK_FONT_STACK}">${escapeXml(pt.label)}</text><text x="${x + 24}" y="${y - 6}" text-anchor="middle" fill="#99f6e4" font-size="11" font-family="${CJK_FONT_STACK}">${pt.value}</text>`
    })
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}"><rect width="${width}" height="${height}" fill="#0b1020"/><text x="24" y="30" fill="#f8fafc" font-size="16" font-family="${CJK_FONT_STACK}">${escapeXml(title)}</text>${bars.join('')}</svg>`
    const lint = lintSvgContent(svg, this.#config.enforceCjkFontFallback)
    const outPath = await resolveSafeDiagramPath(this.#outputDir, fileName, '.svg')
    await writeFile(outPath, svg, 'utf8')
    return { path: outPath, sha256: sha256(svg), points: data.length, lint }
  }

  lintSvg(svg: string) {
    return lintSvgContent(svg, this.#config.enforceCjkFontFallback)
  }

  async exportPngPlan(svgPath: string, pngFileName = 'diagram.png') {
    const outPath = await resolveSafeDiagramPath(this.#outputDir, pngFileName, '.png')
    return {
      sourceSvg: svgPath,
      targetPng: outPath,
      resvgCliConfigured: Boolean(process.env.DSH_RESVG_BIN),
      zeroChromium: true,
    }
  }
}
