import { Link } from 'react-router-dom'
import ProgramCard from '../components/ProgramCard'
import './HomePage.css'

const programs = [
  {
    title: 'Computer Science',
    credential: 'Associate of Science',
    description:
      'Build a strong foundation in programming, algorithms, and software engineering. Transfer-ready pathway to a four-year university.',
    href: '/programs',
  },
  {
    title: 'Business Administration',
    credential: 'Associate of Arts',
    description:
      'Develop essential skills in management, marketing, and finance. Prepares you for the workplace or continued study.',
    href: '/programs',
  },
  {
    title: 'Health Sciences',
    credential: 'Certificate of Achievement',
    description:
      'Start your healthcare career with hands-on training in patient care, medical terminology, and clinical skills.',
    href: '/programs',
  },
]

export default function HomePage() {
  return (
    <div className="home-page">
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="hero">
        <div className="container hero__content">
          <h1 className="hero__heading">Your future starts here.</h1>
          <p className="hero__subheading">
            Riverside Community College offers affordable, high-quality education for
            everyone—whether you are starting fresh, changing careers, or transferring to a
            university.
          </p>
          <Link to="/programs" className="btn btn--secondary hero__cta">
            Explore Programs
          </Link>
          {/*
           * TODO (WEB-104): Add a "Contact an Advisor" button here.
           *
           * Acceptance criteria:
           *   - Button is labeled exactly "Contact an Advisor"
           *   - Selecting it navigates to /contact-advisor
           *   - It follows the existing visual style (use the btn classes above)
           *
           * Hint: Import Link from 'react-router-dom' and use the btn--outline class.
           */}
        </div>
      </section>

      {/* ── Introduction ─────────────────────────────────────── */}
      <section className="section section--alt">
        <div className="container intro">
          <h2>Welcome to Riverside</h2>
          <p>
            Founded in 1962, Riverside Community College has helped more than 200,000 students reach
            their goals. Our faculty bring real-world experience into every classroom, and our
            support services are here for you from orientation to graduation.
          </p>
        </div>
      </section>

      {/* ── Programs ─────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <h2 className="section__heading">Featured Programs</h2>
          <div className="program-grid">
            {programs.map((program) => (
              <ProgramCard key={program.title} {...program} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Student Support ───────────────────────────────────── */}
      <section className="section section--alt support">
        <div className="container">
          <h2>Student Support</h2>
          <p>
            We offer free tutoring, career counseling, financial-aid advising, and a dedicated
            academic-advising team. Our advisors help you choose the right courses, plan your path,
            and stay on track toward your goals.
          </p>
        </div>
      </section>
    </div>
  )
}
