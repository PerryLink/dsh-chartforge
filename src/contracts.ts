export interface ChartSeriesPoint {
  label: string
  value: number
}

export interface SvgLintIssue {
  code: string
  severity: 'error' | 'warning'
  message: string
}

export interface DiagramForgeConfig {
  enabled: boolean
  enforceCjkFontFallback: boolean
  maxSummaryBytes: number
  outputDir?: string
}

export const DEFAULT_DIAGRAM_FORGE_CONFIG: DiagramForgeConfig = {
  enabled: true,
  enforceCjkFontFallback: true,
  maxSummaryBytes: 8192,
}

export class DiagramForgeError extends Error {
  readonly code: string
  constructor(code: string, message: string) {
    super(`${code}: ${message}`)
    this.name = 'DiagramForgeError'
    this.code = code
  }
}
