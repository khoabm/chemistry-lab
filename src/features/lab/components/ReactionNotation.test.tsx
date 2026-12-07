import { render, screen } from '@testing-library/react'
import { I18nextProvider } from 'react-i18next'
import { describe, expect, it } from 'vitest'
import { createLocalization } from '../../../i18n'
import { evaluateReaction } from '../../../simulation/engine/evaluateReaction'
import { ReactionObservation } from './ReactionObservation'

function renderResult(locale: 'en' | 'vi', contents: Parameters<typeof evaluateReaction>[0]['contents']) {
  const result = evaluateReaction({ contents, trigger: 'mix' })
  render(<I18nextProvider i18n={createLocalization(locale)}><ReactionObservation result={result} /></I18nextProvider>)
}

const portion = (chemicalId: string) => ({ chemicalId, quantity: 1 }) as never

describe('reaction notation presentation', () => {
  it('shows the reaction name as a heading without a trailing period', () => {
    renderResult('en', [portion('hydrochloric-acid'), portion('sodium-bicarbonate')])
    expect(screen.getByRole('heading', { level: 3 }).textContent).toBe('Acid and bicarbonate gas formation')
  })

  it.each(['en', 'vi'] as const)('shows atom counts as subscripts in the equation and products (%s)', (locale) => {
    renderResult(locale, [portion('hydrochloric-acid'), portion('sodium-bicarbonate')])
    expect(screen.getByRole('region', { name: locale === 'en' ? 'Reaction equation' : /Phương trình/ })).toHaveTextContent('HCl + NaHCO₃ → NaCl + H₂O + CO₂↑')
    expect(screen.getByText(/\(CO₂\)/)).toHaveTextContent('(H₂O)')
  })
})
