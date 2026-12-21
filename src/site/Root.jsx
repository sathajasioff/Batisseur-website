import '@fontsource/newsreader/latin-400.css'
import '@fontsource/newsreader/latin-500.css'
import '@fontsource/newsreader/latin-400-italic.css'
import '@fontsource/newsreader/latin-500-italic.css'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/inter/latin-700.css'
import { SITE_URL } from '../seo.js'
import '../styles.css'
import Shell from './Shell.jsx'

export const baseMetadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: '/favicon.png', apple: '/favicon.png' },
  applicationName: 'Bâtisseur',
  authors: [{ name: 'Bâtisseur' }],
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
}

export const viewport = { themeColor: '#0f1a12', width: 'device-width', initialScale: 1 }

export default function Root({ lang, children }) {
  return (
    <html lang={lang === 'fr' ? 'fr-CA' : 'en-CA'}>
      <body>
        <Shell lang={lang}>{children}</Shell>
      </body>
    </html>
  )
}
