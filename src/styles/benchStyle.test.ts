import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const css = readFileSync(resolve(__dirname, 'global.css'), 'utf8').replace(/\r\n/g, '\n')
const rule = (selector: string) => {
  const start = css.indexOf(selector + ' {')
  expect(start, selector).toBeGreaterThanOrEqual(0)
  return css.slice(start, css.indexOf('}', start))
}

describe('laboratory bench presentation (visual contract; appearance is checked in the browser)', () => {
  it('gives the bench a lit tabletop and inner depth instead of a flat grid', () => {
    const bench = rule('.workbench')
    expect(bench).toMatch(/radial-gradient/)
    expect(bench).toMatch(/inset/)
    expect(bench).toMatch(/linear-gradient\(rgb\(128 148 125 \/ 6%\) 1px/) // the measuring grid remains
  })

  it('grounds bench equipment with a soft contact shadow that follows the silhouette', () => {
    expect(rule('.workspace-equipment > .equipment-visual')).toMatch(/filter: drop-shadow\(0 3px 3px/)
    expect(rule('.workspace-equipment.is-selected > .equipment-visual')).toMatch(/drop-shadow\(0 0 2px[^)]*\)\) drop-shadow\(0 3px 3px/)
  })

  it('keeps the vessel in view in short landscape Enlarged View', () => {
    const block = css.slice(css.indexOf('@media (max-height: 520px) and (min-width: 701px)'))
    expect(block.slice(0, block.indexOf('\n}\n'))).toMatch(/\.sample-detail-visual \{[^}]*position: sticky/)
    expect(block.slice(0, block.indexOf('\n}\n'))).toMatch(/\.sample-detail-visual \.equipment-visual \{[^}]*height: clamp\(160px/)
  })
})
