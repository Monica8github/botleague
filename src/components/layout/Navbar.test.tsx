import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Navbar from './Navbar'

describe('Navbar', () => {
  it('renders navigation links and toggles the mobile menu', async () => {
    const user = userEvent.setup()

    render(<Navbar />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /programs/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /open navigation menu/i })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /open navigation menu/i }))

    expect(screen.getByRole('button', { name: /close navigation menu/i })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /register/i }).length).toBeGreaterThan(0)
  })
})
