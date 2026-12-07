import { describe, expect, it } from 'vitest'
import type { ChemicalId } from '../chemicals/catalog'
import { evaluateReaction } from './evaluateReaction'

const portions = (ids: readonly ChemicalId[]) => ids.map((chemicalId) => ({ chemicalId, quantity: 1 }))

// Expected forms come from textbook descriptions of each precipitate, not from the implementation.
describe('registered precipitate texture', () => {
  it.each([
    ['R1', ['silver-nitrate', 'sodium-chloride'], 'white', 'curdy'],
    ['R2', ['copper-sulfate', 'sodium-hydroxide'], 'blue', 'gelatinous'],
    ['R3', ['iron-chloride', 'sodium-hydroxide'], 'reddish-brown', 'flocculent'],
    ['R4', ['calcium-chloride', 'sodium-carbonate'], 'white', 'powdery'],
  ] as const)('%s declares its characteristic precipitate form', (reactionId, reactants, color, texture) => {
    const result = evaluateReaction({ contents: portions(reactants), trigger: 'mix' })
    expect(result).toMatchObject({ status: 'reaction', reactionId, effects: [{ type: 'precipitate', color, texture }] })
    expect(evaluateReaction({ contents: portions([...reactants].reverse()), trigger: 'mix' })).toEqual(result)
  })
})
