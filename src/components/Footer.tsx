import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="site-footer__copy">
          &copy; {year} Riverside Community College. All rights reserved.
        </p>
        <p className="site-footer__note">
          This site is a teaching demonstration for software development coursework.
        </p>
      </div>
    </footer>
  )
}
