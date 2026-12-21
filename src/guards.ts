import { mkdir, realpath } from 'node:fs/promises'
import path from 'node:path'
import { DiagramForgeError, type SvgLintIssue } from './contracts.js'

export const CJK_FONT_STACK = "'Noto Sans CJK SC', 'Microsoft YaHei', 'PingFang SC', sans-serif"

export function lintSvgContent(svg: string, enforceCjkFontFallback = true): { ok: boolean; issues: SvgLintIssue[] } {
  const issues: SvgLintIssue[] = []
  if (/<script\b|javascript:|on\w+\s*=/i.test(svg)) {
    issues.push({ code: 'E_SVG_XSS_FORBIDDEN', severity: 'error', message: 'SVG contains forbidden script or event handler' })
  }
  if (/<image\b[^>]*href\s*=\s*["']https?:/i.test(svg)) {
    issues.push({ code: 'E_SVG_EXTERNAL_IMAGE', severity: 'error', message: 'SVG must not reference external network images' })
  }
  if (!/\bviewBox\s*=\s*["'][^"']+["']/.test(svg)) {
    issues.push({ code: 'W_SVG_MISSING_VIEWBOX', severity: 'warning', message: 'Missing viewBox attribute for deterministic scaling' })
  }
  if (enforceCjkFontFallback && /[\u4e00-\u9fff]/.test(svg) && !/(Noto Sans CJK|Microsoft YaHei|PingFang|sans-serif)/i.test(svg)) {
    issues.push({ code: 'W_SVG_NO_CJK_FONT', severity: 'warning', message: 'CJK text detected without CJK font fallback stack' })
  }

  // Detect overlapping <text x="..." y="..."> coordinates
  const coords = new Set<string>()
  for (const m of svg.matchAll(/<text[^>]*\bx=["']([^"']+)["'][^>]*\by=["']([^"']+)["']/g)) {
    const key = `${m[1]},${m[2]}`
    if (coords.has(key)) {
      issues.push({ code: 'W_SVG_TEXT_OVERLAP', severity: 'warning', message: `Overlapping text elements at (${key})` })
    }
    coords.add(key)
  }

  return { ok: issues.every((i) => i.severity !== 'error'), issues }
}

export async function resolveSafeDiagramPath(outputDir: string, fileName: string, ext: string): Promise<string> {
  await mkdir(outputDir, { recursive: true })
  const canonDir = await realpath(path.resolve(outputDir))
  const safe = path.basename(fileName).replace(/[^a-zA-Z0-9._-]/g, '_')
  if (!safe || safe === '.' || safe === '..') {
    throw new DiagramForgeError('E_DIAGRAM_INVALID_NAME', `Invalid filename: ${fileName}`)
  }
  const finalName = safe.toLowerCase().endsWith(ext) ? safe : `${safe}${ext}`
  return path.join(canonDir, finalName)
}

export function escapeXml(raw: string): string {
  return raw.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

export function clampSummary(text: string, maxBytes = 8192): string {
  if (Buffer.byteLength(text, 'utf8') <= maxBytes) return text
  const suffix = '\n...[truncated to <=8 KB budget]'
  return Buffer.from(text, 'utf8').subarray(0, maxBytes - Buffer.byteLength(suffix, 'utf8')).toString('utf8') + suffix
}
