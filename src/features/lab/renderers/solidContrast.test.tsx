import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { evaluateReaction } from '../../../simulation/engine/evaluateReaction'
import type { ChemicalId } from '../../../simulation/chemicals/catalog'
import { EquipmentVisual } from '../components/EquipmentVisual'
import { solidOutline } from './reactionPresentation'

function luminance(hex: string) {
  const channel = (offset: number) => {
    const value = parseInt(hex.slice(offset, offset + 2), 16) / 255
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5)
}
const contrast = (a: string, b: string) => { const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x); return (hi! + 0.05) / (lo! + 0.05) }

describe('pale solid products stay visible', () => {
  it('gives light solids a strong outline and dark solids the normal one', () => {
    const pale = solidOutline('#f2eee4')
    expect(pale.width).toBeGreaterThanOrEqual(0.8)
    expect(contrast(pale.color, '#f2eee4')).toBeGreaterThanOrEqual(3)
    expect(solidOutline('#303330').width).toBeLessThan(pale.width)
  })

  it.each(['beaker', 'test-tube'] as const)('draws the heated copper sulfate residue with the strong outline and a shaded base in a %s', (equipmentType) => {
    const contents = [{ chemicalId: 'copper-sulfate-pentahydrate' as ChemicalId, quantity: 1 }]
    const result = evaluateReaction({ contents, trigger: 'heat' })
    const { container } = render(<EquipmentVisual equipmentType={equipmentType} contents={contents} reactionResult={result} />)
    const solid = container.querySelector('.reacted-solid')!
    expect(Number(solid.getAttribute('stroke-width'))).toBeGreaterThanOrEqual(0.8)
    expect(solid.querySelector('.solid-shade')).toBeInTheDocument()
  })

  it('keeps the dark copper oxide outline unchanged and adds no shade', () => {
    const contents = [{ chemicalId: 'copper-carbonate' as ChemicalId, quantity: 1 }]
    const result = evaluateReaction({ contents, trigger: 'heat' })
    const { container } = render(<EquipmentVisual equipmentType="beaker" contents={contents} reactionResult={result} />)
    const solid = container.querySelector('.reacted-solid')!
    expect(Number(solid.getAttribute('stroke-width'))).toBeLessThan(0.8)
    expect(solid.querySelector('.solid-shade')).not.toBeInTheDocument()
  })
})
