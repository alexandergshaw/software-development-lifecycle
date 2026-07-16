import { Link } from 'react-router-dom'
import './ProgramCard.css'

interface ProgramCardProps {
  title: string
  description: string
  credential: string
  href: string
}

export default function ProgramCard({ title, description, credential, href }: ProgramCardProps) {
  return (
    <article className="program-card">
      <div className="program-card__body">
        <span className="program-card__credential">{credential}</span>
        <h3 className="program-card__title">{title}</h3>
        <p className="program-card__description">{description}</p>
      </div>
      <Link to={href} className="btn btn--outline program-card__link">
        Learn more
      </Link>
    </article>
  )
}
