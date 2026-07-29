import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Hero from './Hero'

describe('Hero', () => {
  it('renders the hero headline and both calls to action', () => {
    render(<Hero />)

    expect(
      screen.getByRole('heading', { name: /build the future with botleague/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /create account/i })).toHaveAttribute('href', '#register')
    expect(screen.getByRole('link', { name: /explore events/i })).toHaveAttribute('href', '#events')
  })
})
