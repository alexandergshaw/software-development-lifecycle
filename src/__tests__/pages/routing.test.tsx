import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import App from '../../App'

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('App routing', () => {
  it('renders the homepage at /', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { name: /your future starts here/i })).toBeInTheDocument()
  })

  it('renders the programs page at /programs', () => {
    renderAt('/programs')
    expect(screen.getByRole('heading', { name: /academic programs/i })).toBeInTheDocument()
  })

  it('renders the about page at /about', () => {
    renderAt('/about')
    expect(screen.getByRole('heading', { name: /about riverside/i })).toBeInTheDocument()
  })

  it('renders the advisor contact page at /contact-advisor', () => {
    renderAt('/contact-advisor')
    expect(screen.getByRole('heading', { name: /contact an advisor/i })).toBeInTheDocument()
  })

  it('renders the 404 page for unknown routes', () => {
    renderAt('/does-not-exist')
    expect(screen.getByRole('heading', { name: /404/i })).toBeInTheDocument()
  })
})
