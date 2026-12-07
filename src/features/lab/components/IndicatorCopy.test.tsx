import { render, screen } from '@testing-library/react'
import { I18nextProvider } from 'react-i18next'
import { describe, expect, it } from 'vitest'
import { createLocalization } from '../../../i18n'
import { chemistryCopy } from '../../../localization/chemistry'
import type { ChemicalId } from '../../../simulation/chemicals/catalog'
import { evaluateReaction } from '../../../simulation/engine/evaluateReaction'
import { ReactionObservation } from './ReactionObservation'

const show = (locale: 'en' | 'vi', ids: readonly ChemicalId[]) => {
  const result = evaluateReaction({ contents: ids.map((chemicalId) => ({ chemicalId, quantity: 1 })), trigger: 'mix' })
  render(<I18nextProvider i18n={createLocalization(locale)}><ReactionObservation result={result} /></I18nextProvider>)
}

describe('indicator wording', () => {
  it.each([
    [['litmus', 'hydrochloric-acid'], 'Litmus in acid', 'The litmus solution turns red.'],
    [['litmus', 'sodium-hydroxide'], 'Litmus in base', 'The litmus solution turns blue.'],
    [['phenolphthalein', 'sodium-hydroxide'], 'Phenolphthalein in base', 'The solution turns pink.'],
  ] as const)('describes %s in English without borrowing the zinc wording', (ids, title, observation) => {
    show('en', ids)
    expect(screen.getByRole('heading', { level: 3 }).textContent).toBe(title)
    expect(screen.getByText(observation)).toBeInTheDocument()
    expect(screen.queryByText(/less strongly blue|zinc/i)).not.toBeInTheDocument()
    expect(screen.getByText('Indicator colors illustrate acidic or basic behavior; they are not a pH measurement.')).toBeInTheDocument()
  })

  it.each([
    [['litmus', 'hydrochloric-acid'], 'Quỳ tím trong axit', 'Dung dịch quỳ tím chuyển sang màu đỏ.'],
    [['litmus', 'sodium-hydroxide'], 'Quỳ tím trong bazơ', 'Dung dịch quỳ tím chuyển sang màu xanh.'],
    [['phenolphthalein', 'sodium-hydroxide'], 'Phenolphtalein trong bazơ', 'Dung dịch chuyển sang màu hồng.'],
    [['phenolphthalein', 'sodium-carbonate'], 'Phenolphtalein trong dung dịch natri cacbonat', 'Dung dịch chuyển sang màu hồng.'],
  ] as const)('describes %s in Vietnamese', (ids, title, observation) => {
    show('vi', ids)
    expect(screen.getByRole('heading', { level: 3 }).textContent).toBe(title)
    expect(screen.getByText(observation)).toBeInTheDocument()
    expect(screen.getByText(/không phải số đo pH/)).toBeInTheDocument()
  })

  it('names the indicator solutions in both languages', () => {
    const vi = chemistryCopy(createLocalization('vi'))
    expect(vi.chemicalName('litmus')).toBe('Dung dịch quỳ tím')
    expect(vi.chemicalName('phenolphthalein')).toBe('Dung dịch phenolphtalein')
    expect(chemistryCopy(createLocalization('en')).chemicalName('litmus')).toBe('Litmus solution')
  })
})
