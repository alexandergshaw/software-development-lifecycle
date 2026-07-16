import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div style={{ textAlign: 'center', padding: '5rem 1rem' }}>
      <h1 style={{ fontSize: '3rem', color: 'var(--color-primary)', marginBottom: '1rem' }}>404</h1>
      <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>
        The page you are looking for does not exist.
      </p>
      <Link to="/" className="btn btn--primary">
        Return home
      </Link>
    </div>
  )
}
