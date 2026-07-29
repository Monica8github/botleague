import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import WhyRegister from './WhyRegister'

describe('WhyRegister', () => {
  it('renders the section heading, benefits, and CTA', () => {
    render(<WhyRegister />)

    expect(screen.getByRole('heading', { name: /join a community that turns ambition into momentum/i })).toBeInTheDocument()
    expect(screen.getByText(/build your network/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /create account/i })).toHaveAttribute('href', '#register')
  })
})
