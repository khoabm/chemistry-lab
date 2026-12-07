import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { ReactionEffect } from '../../../simulation/reactions/types'
import { getContentsLayout } from './contentsPresentation'
import { ReactionEffectsVisual } from './ReactionEffectsVisual'
import { precipitateStyle } from './reactionPresentation'

// Independent WCAG relative-luminance helper (not shared with production code).
function luminance(hex: string) {
  const channel = (offset: number) => {
    const value = parseInt(hex.slice(offset, offset + 2), 16) / 255
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5)
}
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi! + 0.05) / (lo! + 0.05)
}

const textures = ['curdy', 'gelatinous', 'flocculent', 'powdery'] as const
const layout = getContentsLayout([{ chemicalId: 'silver-nitrate', quantity: 1 }], 'beaker')
const effect = (texture: (typeof textures)[number], color: 'white' | 'blue' | 'reddish-brown' = 'white'): ReactionEffect =>
  ({ id: 'p', type: 'precipitate', color, texture })

describe('precipitate presentation by texture', () => {
  it('gives every texture a distinct clump signature', () => {
    const signatures = textures.map((texture) => { const style = precipitateStyle(texture); return `${style.clumps}/${style.size}` })
    expect(new Set(signatures).size).toBe(textures.length)
    expect(precipitateStyle('powdery').clumps).toBeGreaterThan(precipitateStyle('gelatinous').clumps)
    expect(precipitateStyle('powdery').size).toBeLessThan(precipitateStyle('gelatinous').size)
  })

  it('keeps precipitate edges legible against the liquid, which matters most for white solids', () => {
    for (const texture of textures) {
      const style = precipitateStyle(texture)
      expect(contrast(style.edgeColor, '#d7e9ed')).toBeGreaterThanOrEqual(3)
      expect(style.edgeWidth).toBeGreaterThanOrEqual(0.8)
    }
  })

  it('renders the declared texture and a different number of particles per texture', () => {
    const count = (texture: (typeof textures)[number]) => {
      const { container, unmount } = render(<svg><ReactionEffectsVisual effects={[effect(texture)]} layout={layout} /></svg>)
      const group = container.querySelector('[data-reaction-effect="precipitate"]')
      const result = { texture: group?.getAttribute('data-precipitate-texture'), particles: container.querySelectorAll('.precipitate-particle').length }
      unmount()
      return result
    }
    expect(count('powdery')).toEqual({ texture: 'powdery', particles: precipitateStyle('powdery').clumps })
    expect(count('gelatinous')).toEqual({ texture: 'gelatinous', particles: precipitateStyle('gelatinous').clumps })
    expect(count('powdery').particles).toBeGreaterThan(count('gelatinous').particles)
  })
})
