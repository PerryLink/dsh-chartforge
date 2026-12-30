import { defineTool as baseDefineTool, type InferArgs, type ParameterSchemaSpec, type ToolDefinition, type ValueSchemaSpec } from '@deepseek-ai/dsh-tools'
import type { Context } from '@deepseek-ai/cordis'
import { DEFAULT_DIAGRAM_FORGE_CONFIG, type ChartSeriesPoint, type DiagramForgeConfig } from './contracts.js'
import { DiagramForgeEngine } from './core.js'
import { clampSummary } from './guards.js'
import { toStructuredSetupHint } from './internal/setup-hint.js'

export * from './contracts.js'
export * from './core.js'
export * from './guards.js'

type TextBlock = { type: 'text'; text: string }

function defineTool<S extends ParameterSchemaSpec, R>(options: {
  name: string
  description: string
  parameters: S
  output: { schema: ValueSchemaSpec; render: (args: InferArgs<S>, value: any) => TextBlock[] }
  isConcurrencySafe?: (args: InferArgs<S>) => boolean
  execute: (args: InferArgs<S>, exec?: any) => Promise<R>
}): ToolDefinition {
  return baseDefineTool(options as never)
}

export const name = 'dsh-chartforge'
export const inject = ['tools'] as const

export interface DiagramForgeContext extends Context {
}

const text = (v: string) => [{ type: 'text' as const, text: clampSummary(v) }]

const SETUP_HINT_SCHEMA: ValueSchemaSpec = {
  type: 'object',
  additionalProperties: false,
  properties: {
    code: { type: 'string' },
    summary: { type: 'string' },
    nextAction: { type: 'string' },
    yamlSnippet: { type: 'string' },
    docUrl: { type: 'string' },
  },
}

const LINT_RESULT_SCHEMA: ValueSchemaSpec = {
  type: 'object',
  additionalProperties: false,
  properties: {
    ok: { type: 'boolean' },
    issues: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        properties: {
          code: { type: 'string' },
          severity: { type: 'string' },
          message: { type: 'string' },
        },
      },
    },
  },
}

export function createTools(engine: DiagramForgeEngine) {
  const renderMermaid = defineTool({
    name: 'diagram_render_mermaid',
    description: 'Render Mermaid flowchart syntax to a deterministic zero-Chromium SVG with CJK font fallback.',
    parameters: { code: { type: 'string', required: true }, fileName: { type: 'string' } },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          path: { type: 'string' },
          sha256: { type: 'string' },
          nodeCount: { type: 'number' },
          lint: LINT_RESULT_SCHEMA,
        },
      },
      render: (_a, v: { path: string; nodeCount: number }) => text(`SVG (${v.nodeCount} nodes) -> ${v.path}`),
    },
    async execute(args) { return engine.renderMermaid(args.code, args.fileName) },
  })
  const renderChart = defineTool({
    name: 'diagram_render_chart',
    description: 'Render deterministic statistical bar chart SVG with CJK labels.',
    parameters: { title: { type: 'string', required: true }, data: { type: 'array', required: true, items: { type: 'object', additionalProperties: true } }, fileName: { type: 'string' } },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          path: { type: 'string' },
          sha256: { type: 'string' },
          points: { type: 'number' },
          lint: LINT_RESULT_SCHEMA,
        },
      },
      render: (_a, v: { path: string; points: number }) => text(`Chart SVG (${v.points} pts) -> ${v.path}`),
    },
    async execute(args) { return engine.renderChart(args.title, args.data as unknown as ChartSeriesPoint[], args.fileName) },
  })
  const lintSvg = defineTool({
    name: 'diagram_lint_svg',
    description: 'Lint SVG for XSS script tags, external images, missing viewBox, overlapping text, and CJK font fallback.',
    parameters: { svg: { type: 'string', required: true } },
    isConcurrencySafe: () => true,
    output: { schema: LINT_RESULT_SCHEMA, render: (_a, v: { ok: boolean; issues: unknown[] }) => text(`SVG lint ok=${v.ok}, issues=${v.issues.length}`) },
    async execute(args) { return engine.lintSvg(args.svg) },
  })
  const exportPng = defineTool({
    name: 'diagram_export_png',
    description: 'Plan/bridge zero-Chromium SVG-to-PNG rasterization via external resvg CLI.',
    parameters: { svgPath: { type: 'string', required: true }, fileName: { type: 'string' } },
    isConcurrencySafe: () => true,
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          sourceSvg: { type: 'string' },
          targetPng: { type: 'string' },
          resvgCliConfigured: { type: 'boolean' },
          zeroChromium: { type: 'boolean' },
          setupHint: SETUP_HINT_SCHEMA,
        },
      },
      render: (_a, v: { targetPng: string; setupHint?: { summary: string; nextAction: string } }) =>
        text(v.setupHint ? `PNG target -> ${v.targetPng} | ${v.setupHint.summary}` : `PNG target -> ${v.targetPng}`),
    },
    async execute(args) {
      const plan = await engine.exportPngPlan(args.svgPath, args.fileName)
      if (!plan.resvgCliConfigured) {
        return {
          ...plan,
          setupHint: toStructuredSetupHint({
            code: 'E_CHARTFORGE_NO_RESVG',
            summary: '未检测到本地 resvg CLI（DSH_RESVG_BIN 未配置），仅返回 PNG 导出计划',
            nextAction: '请安装 resvg 并设置环境变量 DSH_RESVG_BIN 指向可执行文件，或直接使用已生成的 SVG 矢量图',
          }),
        }
      }
      return plan
    },
  })

  return [renderMermaid, renderChart, lintSvg, exportPng]
}

export async function apply(ctx: DiagramForgeContext, rawConfig: Partial<DiagramForgeConfig> = {}): Promise<void> {
  const fiber = (ctx as { fiber?: { isDisposed?: boolean; signal?: AbortSignal } }).fiber
  if (fiber?.isDisposed || fiber?.signal?.aborted) return
  const config: DiagramForgeConfig = { ...DEFAULT_DIAGRAM_FORGE_CONFIG, ...rawConfig }
  const engine = new DiagramForgeEngine(config)
  if (!config.enabled) return
  ctx.provide?.('perrylinkDiagramForge', engine)
  const registerAll = (): (() => void) => {
    const disposers: Array<() => void> = []
    for (const tool of createTools(engine)) {
      const dispose = ctx.tools.register(tool)
      if (typeof dispose === 'function') disposers.push(dispose)
    }
    return () => {
      for (const dispose of disposers.reverse()) dispose()
    }
  }
  if (typeof ctx.effect === 'function') ctx.effect(registerAll, 'dsh-chartforge: tools')
  else registerAll()
}
