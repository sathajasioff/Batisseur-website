import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../lang.jsx'
import { landing } from '../landing-content.js'
import { LINKS, href } from '../config.js'
import { Logo, Arrow } from './ui.jsx'

export default function Header() {
  const { t, lang, toggle } = useLang()
  const L = landing[lang]
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const goSection = (e, hash) => {
    e.preventDefault()
    setOpen(false)
    const id = hash.slice(1)
    if (pathname === '/') document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    else navigate('/', { state: { scrollTo: id } })
  }

  const items = [
    ...L.nav.slice(0, 4).map(([h, label]) => ({ h, label })),
    { to: '/conferences', label: t.nav.events },
    ...L.nav.slice(4).map(([h, label]) => ({ h, label })),
  ]
  const render = (cls) => items.map((it) => it.to
    ? <NavLink key={it.to} to={it.to} className={cls}>{it.label}</NavLink>
    : <a key={it.h} href={`/${it.h}`} className={cls} onClick={(e) => goSection(e, it.h)}>{it.label}</a>)

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="wrap header-inner">
        <Link to="/" aria-label="Bâtisseur"><Logo /></Link>
        <nav className="nav" aria-label="Principal">{render('nav-link')}</nav>
        <div className="header-actions">
          <a className="members-link" href={LINKS.members} target="_blank" rel="noopener">{t.nav.members}</a>
          <button className="lang-btn" onClick={toggle} aria-label={t.nav.langLabel}>{t.nav.lang}</button>
          <a className="pill pill-dark pill-sm header-cta" href={href(LINKS.bookCall)}>{t.nav.cta}<span className="pill-ico"><Arrow /></span></a>
          <button className="menu-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={t.nav.menu}>
            <span /><span />
          </button>
        </div>
      </div>
      <div className="mobile-nav">
        {render('mobile-link')}
        <NavLink to="/programme" className="mobile-link">{t.nav.program}</NavLink>
        <a href={LINKS.members} target="_blank" rel="noopener" className="mobile-link">{t.nav.members}</a>
        <a className="pill pill-dark" href={href(LINKS.bookCall)}>{t.nav.cta}<span className="pill-ico"><Arrow /></span></a>
      </div>
    </header>
  )
}
