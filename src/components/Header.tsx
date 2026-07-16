import { NavLink } from 'react-router-dom'
import './Header.css'

export default function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="/" className="site-header__brand">
          <span className="site-header__logo">RCC</span>
          <span className="site-header__name">Riverside Community College</span>
        </a>

        <nav aria-label="Main navigation">
          <ul className="nav-list">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/programs"
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                Programs
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact-advisor"
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                Contact Advisor
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
