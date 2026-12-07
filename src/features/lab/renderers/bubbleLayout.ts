export type BubbleKind = 'liquid' | 'heated-solid' | 'immersed' | 'boiling'

// Presentation-only density. Ordering respects docs/REACTION_DYNAMICS.md: gas from a heated solid
// stays gentler than vigorous bubbling through a liquid.
export function bubbleCount(kind: BubbleKind, intensity: 'low' | 'medium', narrow = false): number {
  switch (kind) {
    case 'liquid': return intensity === 'low' ? 5 : 14
    case 'heated-solid': return intensity === 'low' ? 3 : 6
    case 'immersed': return intensity === 'low' ? 6 : 12
    case 'boiling': return narrow ? 6 : 9
  }
}
