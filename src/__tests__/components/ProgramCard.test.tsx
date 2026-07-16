import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import ProgramCard from '../../components/ProgramCard'

describe('ProgramCard', () => {
  const props = {
    title: 'Computer Science',
    credential: 'Associate of Science',
    description: 'Learn to code.',
    href: '/programs',
  }

  it('renders the program title', () => {
    render(
      <MemoryRouter>
        <ProgramCard {...props} />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: /computer science/i })).toBeInTheDocument()
  })

  it('renders the credential badge', () => {
    render(
      <MemoryRouter>
        <ProgramCard {...props} />
      </MemoryRouter>,
    )
    expect(screen.getByText(/associate of science/i)).toBeInTheDocument()
  })

  it('renders a learn more link', () => {
    render(
      <MemoryRouter>
        <ProgramCard {...props} />
      </MemoryRouter>,
    )
    expect(screen.getByRole('link', { name: /learn more/i })).toBeInTheDocument()
  })
})
