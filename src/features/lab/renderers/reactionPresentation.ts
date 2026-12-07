import type { ReactionEffect, SolutionColor } from '../../../simulation/reactions/types'
import type { TFunction } from 'i18next'
import { englishI18n } from '../../../i18n'

// Display colors and wording belong to presentation, never to reaction matching.
export const precipitateColors = {
  white: '#fffefa',
  blue: '#478ecb',
  'reddish-brown': '#a85a3a',
} as const

export type PrecipitateTexture = Extract<ReactionEffect, { type: 'precipitate' }>['texture']

// Deterministic drawing parameters per declared texture; presentation never decides chemistry.
export function precipitateStyle(texture: PrecipitateTexture) {
  return {
    curdy: { clumps: 7, size: 2.4, edgeColor: '#4f6258', edgeWidth: 0.9 },
    gelatinous: { clumps: 5, size: 3.2, edgeColor: '#4f6258', edgeWidth: 1 },
    flocculent: { clumps: 9, size: 2, edgeColor: '#4f6258', edgeWidth: 0.9 },
    powdery: { clumps: 12, size: 1.3, edgeColor: '#4f6258', edgeWidth: 0.8 },
  }[texture]
}

function relativeLuminance(hex: string): number {
  const channel = (offset: number) => {
    const value = parseInt(hex.slice(offset, offset + 2), 16) / 255
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5)
}

// Light solids (for example anhydrous copper sulfate) need a stronger outline to read on the pale bench.
export function solidOutline(fill: string): { color: string; width: number } {
  return relativeLuminance(fill) > 0.6 ? { color: '#4f6258', width: 0.9 } : { color: '#62736b', width: 0.4 }
}

export const solidProductColors = { black: '#303330', 'pale-white': '#f2eee4' } as const
export const solutionColors = {
  blue: '#478ecb', 'paler-blue': '#a1c7d8',
  'litmus-purple': '#9a86c4', 'litmus-red': '#d64b4b', 'litmus-blue': '#4a6fc7',
  colorless: '#d7e9ed', pink: '#e75fa0',
} as const satisfies Record<SolutionColor, string>

export const isIndicatorColor = (color: SolutionColor) => color === 'litmus-red' || color === 'litmus-blue' || color === 'pink'

export function describeReactionEffects(effects: readonly ReactionEffect[], t: TFunction<'ui'> = englishI18n.getFixedT('en', 'ui')): string {
  return effects.map((effect) => {
    switch (effect.type) {
      case 'precipitate': return t(`effect.precipitate.${effect.color}`)
      case 'gas': return t(effect.context === 'immersed-solid' ? 'effect.gas.immersed' : effect.context === 'heated-solid' ? 'effect.gas.solid' : 'effect.gas.liquid')
      case 'solid-color-change': return t(`effect.solid.${effect.color}`)
      case 'temperature-rise': return t('effect.warming')
      case 'solution-color-change': return effect.to === 'litmus-red' || effect.to === 'litmus-blue' || effect.to === 'pink' ? t(`effect.solution.${effect.to}`) : t('effect.solutionFades')
      case 'surface-deposit': return t('effect.surfaceDeposit')
    }
  }).join(' ')
}
