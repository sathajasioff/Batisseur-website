import { Link } from 'react-router-dom'
import { useLang } from '../lang.jsx'
import { LINKS, href } from '../config.js'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <img src={`${import.meta.env.BASE_URL}logo-full.png`} alt="Bâtisseur" className="footer-logo" />
          <p className="footer-tag">{t.footer.tagline}</p>
        </div>
        <div>
          <p className="footer-h">{t.footer.explore}</p>
          <Link to="/programme">{t.nav.program}</Link>
          <Link to="/conferences">{t.nav.events}</Link>
          <Link to="/a-propos">{t.nav.about}</Link>
        </div>
        <div>
          <p className="footer-h">{t.footer.follow}</p>
          <a href={LINKS.skool} target="_blank" rel="noopener">Skool · Niveau 1 Bâtisseur</a>
          <a href={href(LINKS.instagram)}>Instagram</a>
          <a href={href(LINKS.facebook)}>Facebook</a>
          {LINKS.email && <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>}
        </div>
      </div>
      <div className="container footer-bottom">
        <p className="disclaimer">{t.footer.disclaimer}</p>
        <p>© {new Date().getFullYear()} Bâtisseur. {t.footer.rights}</p>
      </div>
    </footer>
  )
}
