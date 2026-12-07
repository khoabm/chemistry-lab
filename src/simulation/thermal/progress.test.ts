import { describe, expect, it } from 'vitest'
import type { SampleThermalState } from '../../types/thermal'
import { heatProgress } from './progress'

const sample = (kind: SampleThermalState['kind'], temperature: number | null, completed = false): SampleThermalState =>
  ({ kind, temperature, referenceUsed: false, energyRemaining: 0, batchId: null, completed })

// Milestones are the documented teaching values (R7 350°C, R8 240°C) from a 25°C start.
describe('heatProgress toward the teaching milestone', () => {
  it.each([
    ['r7', 25, 0], ['r7', 187.5, 0.5], ['r7', 350, 1],
    ['r8', 25, 0], ['r8', 132.5, 0.5], ['r8', 240, 1],
  ] as const)('%s at %s°C is %s of the way', (kind, temperature, expected) => {
    expect(heatProgress(sample(kind, temperature))).toBeCloseTo(expected, 6)
  })

  it('clamps outside the range and increases monotonically', () => {
    expect(heatProgress(sample('r7', 10))).toBe(0)
    expect(heatProgress(sample('r7', 500))).toBe(1)
    const values = [25, 60, 120, 200, 300, 349].map((temperature) => heatProgress(sample('r7', temperature))!)
    expect([...values].sort((a, b) => a - b)).toEqual(values)
  })

  it('is unavailable without a supported heated solid or a usable temperature', () => {
    expect(heatProgress(sample('r7', null))).toBeNull()
    expect(heatProgress(sample('r7', Number.NaN))).toBeNull()
    for (const kind of ['empty', 'aqueous', 'water', 'r6', 'unsupported'] as const) expect(heatProgress(sample(kind, 80))).toBeNull()
  })

  it('reports completion for an already qualified reaction', () => {
    expect(heatProgress(sample('r8', 100, true))).toBe(1)
  })
})
