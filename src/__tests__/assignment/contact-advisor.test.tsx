/**
 * Assignment tests for WEB-104: Add Contact an Advisor Button
 *
 * These tests validate the acceptance criteria for the ticket:
 *   1. A "Contact an Advisor" button appears on the homepage.
 *   2. The button is labeled exactly "Contact an Advisor."
 *   3. Selecting the button opens the advisor contact page.
 *   4. The feature works on desktop and mobile screen sizes.
 *   5. The button follows the website's existing visual style.
 *
 * Run with: npm run test:assignment
 *
 * These tests FAIL on the starter branch by design.
 * They should pass after you complete the assignment.
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import App from '../../App'

function renderHomepage() {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>,
  )
}

describe('WEB-104 – Contact an Advisor button', () => {
  it('AC1 & AC2: the homepage contains an accessible element named "Contact an Advisor"', () => {
    renderHomepage()
    // The button or link must have an accessible name of exactly "Contact an Advisor"
    const element = screen.getByRole('link', { name: 'Contact an Advisor' })
    expect(element).toBeInTheDocument()
  })

  it('AC3: the element links to the /contact-advisor route', () => {
    renderHomepage()
    const element = screen.getByRole('link', { name: 'Contact an Advisor' })
    expect(element).toHaveAttribute('href', '/contact-advisor')
  })

  it('AC3: following the link reaches the advisor contact page', async () => {
    const user = userEvent.setup()
    renderHomepage()
    const element = screen.getByRole('link', { name: 'Contact an Advisor' })
    await user.click(element)
    // After clicking, the advisor contact page heading should be visible
    expect(
      screen.getByRole('heading', { name: /contact an advisor/i, level: 1 }),
    ).toBeInTheDocument()
  })
})
