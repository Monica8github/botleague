import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import About from './About'

describe('About', () => {
  it('renders the section heading and supporting features', () => {
    render(<About />)

    expect(screen.getByRole('heading', { name: /a platform built to accelerate ambition/i })).toBeInTheDocument()
    expect(screen.getByText(/global reach/i)).toBeInTheDocument()
    expect(screen.getByText(/200+/i)).toBeInTheDocument()
  })
})
