import ProgramCard from '../components/ProgramCard'
import './ProgramsPage.css'

const programs = [
  {
    title: 'Computer Science',
    credential: 'Associate of Science',
    description:
      'Covers programming fundamentals, data structures, algorithms, and software engineering. Designed to transfer to a four-year computer science program.',
    href: '/programs',
  },
  {
    title: 'Business Administration',
    credential: 'Associate of Arts',
    description:
      'Covers accounting, management, marketing, and business law. Prepares students for entry-level roles or transfer to a business program.',
    href: '/programs',
  },
  {
    title: 'Health Sciences',
    credential: 'Certificate of Achievement',
    description:
      'Entry pathway to healthcare careers. Covers medical terminology, anatomy, patient communication, and clinical procedures.',
    href: '/programs',
  },
  {
    title: 'Digital Media',
    credential: 'Associate of Arts',
    description:
      'Learn graphic design, video production, web design, and social media strategy. Build a professional portfolio during the program.',
    href: '/programs',
  },
  {
    title: 'Early Childhood Education',
    credential: 'Associate of Science',
    description:
      'Prepares students to work with children from birth to age eight. Covers child development, curriculum planning, and family engagement.',
    href: '/programs',
  },
  {
    title: 'Liberal Arts',
    credential: 'Associate of Arts',
    description:
      'A broad foundation in humanities, social sciences, and natural sciences. Ideal for students who have not yet chosen a major.',
    href: '/programs',
  },
]

export default function ProgramsPage() {
  return (
    <div>
      <header className="page-header">
        <div className="container">
          <h1>Academic Programs</h1>
          <p>Choose the path that fits your goals.</p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="program-grid--full">
            {programs.map((program) => (
              <ProgramCard key={program.title} {...program} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
