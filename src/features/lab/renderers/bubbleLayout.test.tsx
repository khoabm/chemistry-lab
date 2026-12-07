import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { chemicals } from '../../../simulation/chemicals/catalog'
import type { ReactionEffect } from '../../../simulation/reactions/types'
import { EquipmentVisual } from '../components/EquipmentVisual'
import { bubbleCount } from './bubbleLayout'
import { getContentsLayout } from './contentsPresentation'
import { ReactionEffectsVisual } from './ReactionEffectsVisual'

const activePresentation = { startedAt: 0, elapsedMs: 0 }
const liquidLayout = getContentsLayout([{ chemicalId: 'hydrochloric-acid', quantity: 1 }], 'beaker')
const zincLayout = getContentsLayout([{ chemicalId: 'zinc', quantity: 1 }, { chemicalId: 'hydrochloric-acid', quantity: 1 }], 'beaker')
const gas = (context: 'liquid' | 'heated-solid', intensity: 'low' | 'medium'): ReactionEffect => ({ id: 'g', type: 'gas', intensity, context })
const bubblesIn = (effect: ReactionEffect, layout = liquidLayout) =>
  render(<svg><ReactionEffectsVisual effects={[effect]} layout={layout} presentation={activePresentation} /></svg>).container.querySelectorAll('.reaction-bubble').length

describe('bubble density follows the registered intensity', () => {
  it('shows vigorous liquid effervescence and keeps heated-solid gas the gentlest (docs/REACTION_DYNAMICS.md)', () => {
    expect(bubbleCount('liquid', 'medium')).toBeGreaterThanOrEqual(12)
    expect(bubbleCount('heated-solid', 'low')).toBeLessThan(bubbleCount('liquid', 'medium') / 2)
    expect(bubbleCount('heated-solid', 'low')).toBeLessThan(bubbleCount('immersed', 'medium'))
    expect(bubbleCount('immersed', 'medium')).toBeGreaterThanOrEqual(10)
  })

  it('draws more boiling bubbles in a Beaker than a narrow Test tube, both clearly visible', () => {
    expect(bubbleCount('boiling', 'medium', false)).toBeGreaterThanOrEqual(8)
    expect(bubbleCount('boiling', 'medium', true)).toBeGreaterThanOrEqual(5)
    expect(bubbleCount('boiling', 'medium', true)).toBeLessThan(bubbleCount('boiling', 'medium', false))
  })

  it('renders exactly the planned number of bubbles for each phenomenon', () => {
    expect(bubblesIn(gas('liquid', 'medium'))).toBe(bubbleCount('liquid', 'medium'))
    expect(bubblesIn(gas('heated-solid', 'low'))).toBe(bubbleCount('heated-solid', 'low'))
    expect(bubblesIn({ id: 'g', type: 'gas', intensity: 'medium', context: 'immersed-solid', substrate: 'zinc' }, zincLayout)).toBe(bubbleCount('immersed', 'medium'))
    const water = chemicals.find((chemical) => chemical.id === 'water')!
    const contents = [{ chemicalId: water.id, quantity: 1 }]
    for (const [type, narrow] of [['beaker', false], ['test-tube', true]] as const) {
      const { container, unmount } = render(<EquipmentVisual equipmentType={type} contents={contents} boiling />)
      expect(container.querySelectorAll('.water-boiling-bubble')).toHaveLength(bubbleCount('boiling', 'medium', narrow))
      unmount()
    }
  })
})
