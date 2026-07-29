import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import UserJourney from './UserJourney'

describe('UserJourney', () => {
  it('renders the section heading and each journey step', () => {
    render(<UserJourney />)

    expect(screen.getByRole('heading', { name: /from first discovery to final showcase/i })).toBeInTheDocument()
    expect(screen.getByText(/discover the right challenge/i)).toBeInTheDocument()
    expect(screen.getByText(/create your profile/i)).toBeInTheDocument()
    expect(screen.getByText(/compete with confidence/i)).toBeInTheDocument()
  })
})
