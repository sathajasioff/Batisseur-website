'use client'
import Link from 'next/link'
import { useLang } from '../lang.jsx'
import { landing } from '../landing-content.js'
import { LINKS, href } from '../config.js'
import { Arrow } from './ui.jsx'

export default function Footer() {
  const { book } = useLang()
  const { t, lang, lp } = useLang()
  const C = landing[lang].closing
  return (
    <footer className="footer2">
      <div className="wrap">
        <div className="closing">
          <div>
            <p className="eyebrow is-light"><span />{C.kicker}</p>
            <h2 className="h2">{C.title[0]}<em>{C.title[1]}</em></h2>
          </div>
          <a className="pill pill-green" href={book}>{C.cta}<span className="pill-ico"><Arrow /></span></a>
        </div>
        <div className="footer2-grid">
          <div>
            <img src={`/logo-full-white.png`} alt="Bâtisseur" className="footer-logo" />
            <p className="footer-tag">{t.footer.tagline}</p>
          </div>
          <div>
            <p className="footer-h">{t.footer.explore}</p>
            <Link href={lp('/programme')}>{t.nav.program}</Link>
            <Link href={lp('/conferences')}>{t.nav.events}</Link>
            <Link href={lp('/a-propos')}>{t.nav.about}</Link>
          </div>
          <div>
            <p className="footer-h">{t.footer.follow}</p>
            <a href={LINKS.skool} target="_blank" rel="noopener">Skool · Niveau 1 Bâtisseur</a>
            {LINKS.instagram && <a href={LINKS.instagram} target="_blank" rel="noopener">Instagram · @batisseur.immo</a>}
            <a href={LINKS.members} target="_blank" rel="noopener">{t.nav.members}</a>
            {LINKS.facebook && <a href={LINKS.facebook} target="_blank" rel="noopener">Facebook</a>}
            {LINKS.email && <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>}
          </div>
        </div>
        <div className="footer2-bottom">
          <p className="disclaimer">{t.footer.disclaimer}</p>
          <p>© {new Date().getFullYear()} Bâtisseur. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  )
}
