import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { ChemicalId } from '../../../simulation/chemicals/catalog'
import { evaluateReaction } from '../../../simulation/engine/evaluateReaction'
import { EquipmentVisual } from '../components/EquipmentVisual'
import { blendLiquidColors, getContentsLayout } from './contentsPresentation'

const portions = (...entries: [ChemicalId, number][]) => entries.map(([chemicalId, quantity]) => ({ chemicalId, quantity }))

describe('blendLiquidColors', () => {
  it('averages liquid colors by simplified quantity (hand-computed literals)', () => {
    // CuSO4 #478ecb and NaCl solution #d7e9ed, per channel: (71+215)/2=143, (142+233)/2=187.5→188, (203+237)/2=220.
    expect(blendLiquidColors(getContentsLayout(portions(['copper-sulfate', 1], ['sodium-chloride', 1]), 'beaker').liquids)).toBe('#8fbcdc')
    // 3:1 weighting: (3*71+215)/4=107, (3*142+233)/4=164.75→165, (3*203+237)/4=211.5→212.
    expect(blendLiquidColors(getContentsLayout(portions(['copper-sulfate', 3], ['sodium-chloride', 1]), 'beaker').liquids)).toBe('#6ba5d4')
  })

  it('keeps a single liquid and ignores solids', () => {
    expect(blendLiquidColors(getContentsLayout(portions(['copper-sulfate', 2]), 'beaker').liquids)).toBe('#478ecb')
    expect(blendLiquidColors(getContentsLayout(portions(['zinc', 1]), 'beaker').liquids)).toBeNull()
  })
})

describe('liquids after an unsupported Mix', () => {
  const contents = portions(['copper-sulfate', 1], ['sodium-chloride', 1])
  const bands = (result: ReturnType<typeof evaluateReaction> | null) =>
    [...render(<EquipmentVisual equipmentType="beaker" contents={contents} reactionResult={result} />).container.querySelectorAll('[data-content-state="liquid"]')]

  it('shows separate starting bands before Mix and one uniform solution after "no observable reaction"', () => {
    expect(bands(null)).toHaveLength(2)
    const result = evaluateReaction({ contents, trigger: 'mix' })
    expect(result.status).toBe('no-reaction')
    const mixed = bands(result)
    expect(mixed).toHaveLength(1)
    expect(mixed[0]!.getAttribute('fill')).toBe('#8fbcdc')
  })
})
