import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import JoinEcosystem from './JoinEcosystem'

describe('JoinEcosystem', () => {
  it('renders the section heading, highlights, cards, and CTA', () => {
    render(<JoinEcosystem />)

    expect(screen.getByRole('heading', { name: /join the botleague ecosystem/i })).toBeInTheDocument()
    expect(screen.getByText(/global mentors/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /join now/i })).toHaveAttribute('href', '#top')
    expect(screen.getAllByRole('article')).toHaveLength(4)
  })
})
