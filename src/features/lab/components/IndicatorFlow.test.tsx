import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { LabPage } from './LabPage'

afterEach(cleanup)
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))

describe('indicator demonstration through the laboratory page', () => {
  it('registers a result only after the explicit Mix, in either order', () => {
    render(<LabPage />)
    click('Add Beaker')
    click('Add Hydrochloric acid')
    click('Add Litmus solution')
    expect(screen.queryByRole('status', { name: 'Mix result' })).not.toBeInTheDocument()
    click('Mix')
    expect(screen.getByRole('status', { name: 'Mix result' })).toHaveTextContent('Litmus in acid')
    expect(screen.getByText('The litmus solution turns red.')).toBeInTheDocument()
  })

  it('treats three substances as no registered reaction instead of inferring neutralization', () => {
    render(<LabPage />)
    click('Add Beaker')
    click('Add Litmus solution')
    click('Add Hydrochloric acid')
    click('Add Sodium hydroxide')
    click('Mix')
    expect(screen.getByRole('status', { name: 'Mix result' })).toHaveTextContent('No observable reaction')
  })
})
