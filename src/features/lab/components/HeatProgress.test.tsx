import { render, screen } from '@testing-library/react'
import { I18nextProvider } from 'react-i18next'
import { describe, expect, it } from 'vitest'
import { createLocalization } from '../../../i18n'
import type { HeatEvaluationState, HeatingState } from '../../../types/heating'
import { HeatingStatus } from './HeatingStatus'

const heating: HeatingState = { status: 'heating', lampId: 'lamp-1' }
const idle: HeatingState = { status: 'not-heating' }
const pending: HeatEvaluationState = { status: 'pending', requestId: 1 }

function show(locale: 'en' | 'vi', state: HeatingState, evaluation: HeatEvaluationState, progress: number | null) {
  return render(<I18nextProvider i18n={createLocalization(locale)}><HeatingStatus state={state} evaluation={evaluation} progress={progress} /></I18nextProvider>)
}

describe('heating progress feedback', () => {
  it.each([['en', 'Progress toward the teaching milestone'], ['vi', 'Tiến độ tới mốc minh họa']] as const)('shows an accessible progress bar while a Heat check is pending (%s)', (locale, label) => {
    show(locale, heating, pending, 0.42)
    const bar = screen.getByRole('progressbar', { name: label })
    expect(bar).toHaveAttribute('aria-valuemin', '0')
    expect(bar).toHaveAttribute('aria-valuemax', '100')
    expect(bar).toHaveAttribute('aria-valuenow', '42')
  })

  it('stays hidden without progress, without heating, or when the check is not pending', () => {
    for (const [state, evaluation, progress] of [[heating, pending, null], [idle, pending, 0.4], [heating, { status: 'idle' }, 0.4], [heating, { status: 'evaluated' }, 1]] as const) {
      const { unmount } = show('en', state, evaluation, progress)
      expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
      unmount()
    }
  })
})
