import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { apply } from '../lib/index.js'

test('diagram_export_png returns structured setupHint when DSH_RESVG_BIN is unset', async () => {
  const prev = process.env.DSH_RESVG_BIN
  delete process.env.DSH_RESVG_BIN
  const tmpDir = mkdtempSync(path.join(os.tmpdir(), 'dsh-chartforge-hint-'))
  try {
    const registered: Array<{ name: string; execute: (args: Record<string, unknown>) => Promise<any> }> = []
    await apply(
      {
        tools: { register: (t: any) => registered.push(t) },
      } as never,
      { outputDir: tmpDir },
    )

    const exportTool = registered.find((t) => t.name === 'diagram_export_png')
    assert.ok(exportTool, 'diagram_export_png should be registered')

    const result = await exportTool.execute({ svgPath: 'diagram.svg', fileName: 'diagram.png' })
    assert.equal(result.resvgCliConfigured, false)
    assert.equal(result.setupHint?.code, 'E_CHARTFORGE_NO_RESVG')
    assert.match(result.setupHint?.nextAction ?? '', /DSH_RESVG_BIN/)
  } finally {
    if (prev !== undefined) process.env.DSH_RESVG_BIN = prev
    rmSync(tmpDir, { recursive: true, force: true })
  }
})
