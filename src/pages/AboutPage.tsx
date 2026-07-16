import './AboutPage.css'

export default function AboutPage() {
  return (
    <div>
      <header className="page-header">
        <div className="container">
          <h1>About Riverside</h1>
          <p>Serving our community since 1962.</p>
        </div>
      </header>

      <section className="section">
        <div className="container about-content">
          <h2>Our Mission</h2>
          <p>
            Riverside Community College provides accessible, high-quality education that prepares
            students for transfer, careers, and lifelong learning. We are committed to student
            success and to the economic and cultural vitality of the communities we serve.
          </p>

          <h2>Our History</h2>
          <p>
            Founded in 1962 with an enrollment of fewer than 500 students, Riverside has grown into
            a regional institution serving more than 15,000 students each year across credit and
            non-credit programs.
          </p>

          <h2>Campus Life</h2>
          <p>
            Students at Riverside have access to a modern library, tutoring center, fitness
            facility, student government, and more than 40 clubs and organizations. We believe that
            a full college experience extends beyond the classroom.
          </p>
        </div>
      </section>
    </div>
  )
}
