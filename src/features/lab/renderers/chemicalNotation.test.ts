import { describe, expect, it } from 'vitest'
import { formatFormula } from './chemicalNotation'

describe('formatFormula', () => {
  it.each([
    ['HCl + NaHCO3 → NaCl + H2O + CO2↑', 'HCl + NaHCO₃ → NaCl + H₂O + CO₂↑'],
    ['CuSO4 + 2NaOH → Cu(OH)2↓ + Na2SO4', 'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄'],
    ['FeCl3 + 3NaOH → Fe(OH)3↓ + 3NaCl', 'FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl'],
    ['CuSO4·5H2O → CuSO4 + 5H2O', 'CuSO₄·5H₂O → CuSO₄ + 5H₂O'],
    ['Cu2CO3(OH)2 → 2CuO + CO2↑ + H2O', 'Cu₂CO₃(OH)₂ → 2CuO + CO₂↑ + H₂O'],
    ['Zn + 2HCl → ZnCl2 + H2↑', 'Zn + 2HCl → ZnCl₂ + H₂↑'],
    ['C12H22O11', 'C₁₂H₂₂O₁₁'],
  ])('writes subscripts only for atom counts in %s', (input, expected) => {
    expect(formatFormula(input)).toBe(expected)
  })

  it('keeps leading coefficients and already formatted text unchanged', () => {
    expect(formatFormula('2NaOH + 3H2SO4')).toBe('2NaOH + 3H₂SO₄')
    expect(formatFormula('AgNO₃')).toBe('AgNO₃')
    expect(formatFormula('Zn')).toBe('Zn')
    expect(formatFormula('')).toBe('')
  })
})
