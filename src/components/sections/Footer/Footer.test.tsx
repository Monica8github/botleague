import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Footer from './Footer'

describe('Footer', () => {
  it('renders brand content, navigation links, contact details, and legal links', () => {
    render(<Footer />)

    expect(screen.getByRole('heading', { name: /quick links/i })).toBeInTheDocument()

    const brandLink = screen.getAllByRole('link', { name: /botleague/i }).find((link) => link.getAttribute('href') === '#top')
    expect(brandLink).toBeInTheDocument()

    expect(screen.getByRole('link', { name: /hello@botleague.com/i })).toHaveAttribute('href', 'mailto:hello@botleague.com')
    expect(screen.getByRole('link', { name: /privacy policy/i })).toHaveAttribute('href', '#privacy')
  })
})
