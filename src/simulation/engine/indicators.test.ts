import { describe, expect, it } from 'vitest'
import { chemicals, findChemical, type ChemicalId } from '../chemicals/catalog'
import { evaluateReaction } from './evaluateReaction'

const portions = (ids: readonly string[], quantity = 1) => ids.map((id) => ({ chemicalId: id as ChemicalId, quantity }))

// Colors and conditions follow the usual school indicator behaviour; expectations are literals, not derived from the code.
describe('registered indicator demonstrations (litmus and phenolphthalein)', () => {
  it('adds the two indicator solutions to the selectable catalog', () => {
    expect(findChemical('litmus')).toMatchObject({ formula: 'Litmus', state: 'liquid' })
    expect(findChemical('phenolphthalein')).toMatchObject({ formula: 'C₂₀H₁₄O₄', state: 'liquid' })
    expect(chemicals).toHaveLength(15)
  })

  it.each([
    ['R11', ['litmus', 'hydrochloric-acid'], 'litmus-purple', 'litmus-red'],
    ['R12', ['litmus', 'sodium-hydroxide'], 'litmus-purple', 'litmus-blue'],
    ['R13', ['phenolphthalein', 'sodium-hydroxide'], 'colorless', 'pink'],
    ['R14', ['phenolphthalein', 'sodium-carbonate'], 'colorless', 'pink'],
  ] as const)('%s matches in either order with exactly one color-change effect', (reactionId, reactants, from, to) => {
    const result = evaluateReaction({ contents: portions(reactants), trigger: 'mix' })
    expect(result).toMatchObject({ status: 'reaction', reactionId, trigger: 'mix', products: [], effects: [{ type: 'solution-color-change', from, to }] })
    expect(result.status === 'reaction' && result.effects).toHaveLength(1)
    expect(evaluateReaction({ contents: portions([...reactants].reverse()), trigger: 'mix' })).toEqual(result)
    expect(evaluateReaction({ contents: [{ chemicalId: reactants[0], quantity: 5 }, { chemicalId: reactants[1], quantity: 1 }], trigger: 'mix' })).toEqual(result)
  })

  it('does not infer other behaviour: neutral salt, acid with phenolphthalein, heat, or three substances', () => {
    expect(evaluateReaction({ contents: portions(['litmus', 'sodium-chloride']), trigger: 'mix' }).status).toBe('no-reaction')
    expect(evaluateReaction({ contents: portions(['phenolphthalein', 'hydrochloric-acid']), trigger: 'mix' }).status).toBe('no-reaction')
    expect(evaluateReaction({ contents: portions(['litmus', 'hydrochloric-acid']), trigger: 'heat' }).status).toBe('no-reaction')
    expect(evaluateReaction({ contents: portions(['litmus', 'hydrochloric-acid', 'sodium-hydroxide']), trigger: 'mix' }).status).toBe('no-reaction')
    expect(evaluateReaction({ contents: portions(['litmus']), trigger: 'mix' }).status).toBe('no-reaction')
  })
})
