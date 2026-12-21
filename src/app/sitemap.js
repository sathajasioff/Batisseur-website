import { ROUTES, urlFor } from '../seo.js'

export const dynamic = 'force-static'

export default function sitemap() {
  const now = new Date()
  return ROUTES.flatMap((path) => ['fr', 'en'].map((lang) => ({
    url: urlFor(lang, path),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: path === '/' ? (lang === 'fr' ? 1 : 0.9) : 0.7,
    alternates: { languages: { 'fr-CA': urlFor('fr', path), 'en-CA': urlFor('en', path) } },
  })))
}
