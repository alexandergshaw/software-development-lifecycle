import { useState } from 'react'
import './AdvisorContactPage.css'

export default function AdvisorContactPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // This form does not connect to a backend.
    // In a real application you would send the data to an API here.
    setSubmitted(true)
  }

  return (
    <div>
      <header className="page-header">
        <div className="container">
          <h1>Contact an Advisor</h1>
          <p>We are here to help you succeed.</p>
        </div>
      </header>

      <section className="section">
        <div className="container advisor-layout">
          {/* ── Advising information ─────────────────────────── */}
          <aside className="advisor-info">
            <h2>Academic Advising</h2>
            <p>
              Our advisors help you choose the right courses, plan your academic path, explore
              transfer options, and connect you with financial aid and support services.
            </p>

            <h3>Office Hours</h3>
            <ul className="advisor-hours">
              <li>
                <strong>Monday – Thursday</strong> 8:00 AM – 6:00 PM
              </li>
              <li>
                <strong>Friday</strong> 8:00 AM – 4:00 PM
              </li>
              <li>
                <strong>Saturday</strong> 9:00 AM – 12:00 PM
              </li>
            </ul>

            <h3>Contact Information</h3>
            <ul className="advisor-contact-list">
              <li>
                <strong>Email:</strong>{' '}
                <a href="mailto:advising@riverside.edu">advising@riverside.edu</a>
              </li>
              <li>
                <strong>Phone:</strong> <a href="tel:+15559876543">(555) 987-6543</a>
              </li>
            </ul>
          </aside>

          {/* ── Contact form ─────────────────────────────────── */}
          <div className="advisor-form-wrapper">
            <h2>Send a Message</h2>

            {submitted ? (
              <div className="form-success" role="alert">
                <strong>Message received!</strong> An advisor will follow up within one business
                day.
              </div>
            ) : (
              <form className="advisor-form" onSubmit={handleSubmit} noValidate>
                <div className="form-field">
                  <label htmlFor="name">Full name</label>
                  <input id="name" name="name" type="text" required autoComplete="name" />
                </div>

                <div className="form-field">
                  <label htmlFor="email">Email address</label>
                  <input id="email" name="email" type="email" required autoComplete="email" />
                </div>

                <div className="form-field">
                  <label htmlFor="program">Program of interest (optional)</label>
                  <input id="program" name="program" type="text" />
                </div>

                <div className="form-field">
                  <label htmlFor="message">Your question</label>
                  <textarea id="message" name="message" rows={5} required />
                </div>

                <button type="submit" className="btn btn--primary">
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
