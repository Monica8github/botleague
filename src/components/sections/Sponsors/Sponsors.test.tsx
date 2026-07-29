import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Sponsors from './Sponsors'

describe('Sponsors', () => {
  it('renders the section heading, subtitle, and sponsor logos', () => {
    render(<Sponsors />)

    expect(screen.getByRole('heading', { name: /trusted by ambitious builders/i })).toBeInTheDocument()
    expect(screen.getByText(/partners and supporters/i)).toBeInTheDocument()
    expect(screen.getAllByRole('img')).toHaveLength(4)
  })
})
