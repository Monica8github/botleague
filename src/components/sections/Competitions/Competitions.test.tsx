import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Competitions from './Competitions'

describe('Competitions', () => {
  it('renders the section heading and competition cards', () => {
    render(<Competitions />)

    expect(screen.getByRole('heading', { name: /explore the next wave of elite events/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /view details/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /join live/i })).toBeInTheDocument()
  })
})
