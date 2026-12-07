import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { ChemicalId } from '../../../simulation/chemicals/catalog'
import { evaluateReaction } from '../../../simulation/engine/evaluateReaction'
import { EquipmentVisual } from '../components/EquipmentVisual'

const draw = (ids: readonly ChemicalId[], type: 'beaker' | 'test-tube') => {
  const contents = ids.map((chemicalId) => ({ chemicalId, quantity: 1 }))
  const { container } = render(<EquipmentVisual equipmentType={type} contents={contents} reactionResult={evaluateReaction({ contents, trigger: 'mix' })} />)
  return container.querySelector('.reacted-liquid')!
}

// Classroom colors written as literals: litmus red/blue, phenolphthalein pink.
describe('indicator colors in the vessel', () => {
  it.each([
    [['litmus', 'hydrochloric-acid'], '#9a86c4', '#d64b4b'],
    [['litmus', 'sodium-hydroxide'], '#9a86c4', '#4a6fc7'],
    [['phenolphthalein', 'sodium-hydroxide'], '#d7e9ed', '#e75fa0'],
    [['phenolphthalein', 'sodium-carbonate'], '#d7e9ed', '#e75fa0'],
  ] as const)('%s starts %s and ends %s in both vessels', (ids, initial, final) => {
    for (const type of ['beaker', 'test-tube'] as const) {
      const liquid = draw(ids, type)
      expect(liquid.getAttribute('fill')).toBe(final)
      expect((liquid as SVGElement).style.getPropertyValue('--solution-initial')).toBe(initial)
      expect((liquid as SVGElement).style.getPropertyValue('--solution-final')).toBe(final)
    }
  })
})
