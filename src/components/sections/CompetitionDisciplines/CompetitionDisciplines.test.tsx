import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import CompetitionDisciplines from './CompetitionDisciplines'

describe('CompetitionDisciplines', () => {
  it('renders the heading and discipline cards', () => {
    render(<CompetitionDisciplines />)

    expect(screen.getByRole('heading', { name: /a clear map of the tracks that matter/i })).toBeInTheDocument()
    expect(screen.getByText(/autonomous driving/i)).toBeInTheDocument()
    expect(screen.getByText(/safety-first systems/i)).toBeInTheDocument()
  })
})
