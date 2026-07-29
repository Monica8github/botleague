import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Categories from './Categories'

describe('Categories', () => {
  it('renders the section heading and category cards', () => {
    render(<Categories />)

    expect(screen.getByRole('heading', { name: /find the competition that fits your edge/i })).toBeInTheDocument()
    expect(screen.getByText(/autonomous systems/i)).toBeInTheDocument()
    expect(screen.getByText(/12 competitions/i)).toBeInTheDocument()
  })
})
