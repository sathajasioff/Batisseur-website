import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { useLang } from '../lang.jsx'
import { LINKS, href } from '../config.js'
import { Logo } from './ui.jsx'

export default function Header() {
  const { t, toggle } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const links = [
    ['/programme', t.nav.program],
    [LINKS.skool, t.nav.community, true],
    ['/conferences', t.nav.events],
    ['/a-propos', t.nav.about],
  ]

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container header-inner">
        <Link to="/" aria-label="Bâtisseur — accueil"><Logo /></Link>
        <nav className="nav" aria-label="Principal">
          {links.map(([to, label, ext]) => ext
            ? <a key={to} href={to} target="_blank" rel="noopener" className="nav-link">{label}</a>
            : <NavLink key={to} to={to} className="nav-link">{label}</NavLink>)}
        </nav>
        <div className="header-actions">
          <a className="members-link" href={LINKS.members} target="_blank" rel="noopener">{t.nav.members}</a>
          <button className="lang-btn" onClick={toggle} aria-label={t.nav.langLabel}>{t.nav.lang}</button>
          <a className="btn btn-primary btn-sm header-cta" href={href(LINKS.bookCall)}>{t.nav.cta}</a>
          <button className="menu-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={t.nav.menu}>
            <span /><span />
          </button>
        </div>
      </div>
      <div className="mobile-nav">
        {links.map(([to, label, ext]) => ext
          ? <a key={to} href={to} target="_blank" rel="noopener" className="mobile-link">{label}</a>
          : <NavLink key={to} to={to} className="mobile-link">{label}</NavLink>)}
        <a href={LINKS.members} target="_blank" rel="noopener" className="mobile-link">{t.nav.members}</a>
        <a className="btn btn-primary" href={href(LINKS.bookCall)}>{t.nav.cta}</a>
      </div>
    </header>
  )
}
