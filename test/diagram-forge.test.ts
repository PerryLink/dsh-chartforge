import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { DiagramForgeEngine } from '../src/core.ts'
import { lintSvgContent } from '../src/guards.ts'
import { apply } from '../src/index.ts'

test('Mermaid and Chart SVG render deterministically with CJK font fallback and clean lint', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'dsh-diagram-'))
  t.after(() => rm(dir, { recursive: true, force: true }))

  const engine = new DiagramForgeEngine({ outputDir: dir })
  const m = await engine.renderMermaid('A["输入"] --> B["脱敏"] --> C["输出"]', 'flow.svg')
  assert.equal(m.lint.ok, true)
  assert.ok((await readFile(m.path, 'utf8')).includes('Noto Sans CJK SC'))

  const c = await engine.renderChart('季度营收', [{ label: 'Q1', value: 120 }, { label: 'Q2', value: 185 }], 'rev.svg')
  assert.equal(c.points, 2)
  assert.equal(c.lint.ok, true)
})

test('diagram_lint_svg rejects script XSS and flags overlapping coordinates', () => {
  const bad = lintSvgContent('<svg viewBox="0 0 100 100"><script>alert(1)</script></svg>')
  assert.equal(bad.ok, false)
  assert.ok(bad.issues.some((i) => i.code === 'E_SVG_XSS_FORBIDDEN'))

  const overlap = lintSvgContent('<svg viewBox="0 0 100 100"><text x="10" y="20">A</text><text x="10" y="20">B</text></svg>')
  assert.ok(overlap.issues.some((i) => i.code === 'W_SVG_TEXT_OVERLAP'))
})

test('apply registers exactly 4 diagram_* tools', async () => {
  const registered: Array<{ name: string }> = []
  await apply({ tools: { register: (t: { name: string }) => registered.push(t) } } as never)
  assert.deepEqual(registered.map((t) => t.name), ['diagram_render_mermaid', 'diagram_render_chart', 'diagram_lint_svg', 'diagram_export_png'])
})
