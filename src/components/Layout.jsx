import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Art, SiteBackdrop } from './Art'
import { trackEvent, trackPage } from '../analytics'
import { contact } from '../data/resume'
import { site } from '../data/site'

const links = [
  { to: '/#work', label: 'Work' },
  { to: '/#about', label: 'About' },
  { to: '/#experience', label: 'Experience' },
  { to: '/#contact', label: 'Contact' },
]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    trackPage(pathname)
  }, [pathname])

  // Close the mobile menu on navigation; scroll to #section or top.
  useEffect(() => {
    setOpen(false)
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <>
      <SiteBackdrop />
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="nav">
        <div className="nav__inner">
          <Link to="/" className="nav__brand" aria-label="Shruti Khetade, home">
            <Art name="orange-3" w={36} loading="eager" />
            <span>Shruti Khetade</span>
          </Link>
          <button
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="nav-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <span aria-hidden="true">{open ? '✕' : '☰'}</span>
          </button>
          <nav id="nav-menu" className={`nav__menu ${open ? 'is-open' : ''}`} aria-label="Main">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="nav__link">
                {l.label}
              </Link>
            ))}
            <a className="nav__link" href={contact.resume} target="_blank" rel="noreferrer" onClick={() => trackEvent('resume-download')}>
              Resume
            </a>
            {site.parkModeLive && (
              <NavLink to="/parks" className="btn btn--park">
                <span aria-hidden="true">⛰</span> Park Mode
              </NavLink>
            )}
          </nav>
        </div>
      </header>
      <main id="main" className="site-main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="footer site-main">
        <div className="footer__inner">
          <p>© {new Date().getFullYear()} Shruti Khetade · Designed & built by me with React</p>
          <p className="footer__links">
            <a href={`mailto:${contact.email}`}>Email</a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
          </p>
        </div>
      </footer>
    </>
  )
}
