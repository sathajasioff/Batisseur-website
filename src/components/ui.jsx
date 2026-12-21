import { Link } from 'react-router-dom'

export function Button({ to, href, children, variant = 'primary', ...rest }) {
  const cls = `btn btn-${variant}`
  if (to) return <Link className={cls} to={to} {...rest}>{children}<Arrow /></Link>
  return <a className={cls} href={href || '#'} {...rest}>{children}<Arrow /></a>
}

export function Arrow() {
  return (
    <svg className="arrow" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Kicker({ children }) {
  return <p className="kicker"><span className="kicker-dot" />{children}</p>
}

export function PageHero({ eyebrow, title, lead, children }) {
  return (
    <section className="page-hero">
      <div className="container">
        <Kicker>{eyebrow}</Kicker>
        <h1 className="page-title">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children && <div className="hero-actions">{children}</div>}
      </div>
    </section>
  )
}

export function Check({ ok = true }) {
  return ok ? (
    <svg className="check" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
  ) : (
    <svg className="cross" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"/></svg>
  )
}

export function Logo() {
  return (
    <span className="logo">
      <img src={`${import.meta.env.BASE_URL}logo-mark.png`} alt="" width="15" height="40" />
      <span>BÂTISSEUR</span>
    </span>
  )
}
