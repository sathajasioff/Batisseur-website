// SEO settings: page titles, descriptions, canonical URLs, hreflang and JSON-LD.
// TODO: set NEXT_PUBLIC_SITE_URL on the host (Railway) to the final domain.
import { content } from './content.js'

// Accepts "https://example.com", "example.com" or "example.com/" (adds https://, drops the trailing slash).
// Falls back to the Railway domain, then to a placeholder.
const rawSite = (process.env.NEXT_PUBLIC_SITE_URL || process.env.RAILWAY_PUBLIC_DOMAIN || 'www.premierimmeuble.com').trim()
export const SITE_URL = (/^https?:\/\//i.test(rawSite) ? rawSite : `https://${rawSite}`).replace(/\/+$/, '')
const OG = '/og.jpg'

export const ROUTES = ['/', '/programme', '/conferences', '/a-propos']

const PAGES = {
  fr: {
    '/': {
      title: 'Acheter ton premier plex : formation immobilière | Bâtisseur',
      description: 'Apprends à acheter ton premier plex (duplex, triplex) à Montréal : mise de fonds, financement, analyse et structure. Conférences à Montréal et communauté privée.',
    },
    '/programme': {
      title: 'Programme pour acheter un plex au Québec | Bâtisseur Blueprint',
      description: 'Le Bâtisseur Blueprint : un plan étape par étape pour acheter ton premier plex, de la qualification bancaire à ton 5e immeuble. Réserve un appel.',
    },
    '/conferences': {
      title: 'Conférence immobilière gratuite à Montréal | Bâtisseur',
      description: 'Conférences gratuites à Montréal pour apprendre à acheter un duplex ou un triplex : financement, mise de fonds, erreurs à éviter. 175 participants en 2026.',
    },
    '/a-propos': {
      title: 'À propos de Bâtisseur, fondé à Montréal en 2026',
      description: 'Bâtisseur, formation pour acheter son premier plex à Montréal, fondée en 2026 par Serujan Kaneshalingam : notre histoire, nos conférences et notre approche.',
    },
  },
  en: {
    '/': {
      title: 'Buy Your First Plex in Montréal | Bâtisseur',
      description: 'Learn how to buy your first plex (duplex, triplex) in Montréal: down payment, financing, analysis and structure. Conferences in Montréal and a private community.',
    },
    '/programme': {
      title: 'Program to Buy a Plex in Québec | Bâtisseur Blueprint',
      description: 'The Bâtisseur Blueprint: a step-by-step plan to buy your first plex, from bank qualification to your 5th property. Book a call.',
    },
    '/conferences': {
      title: 'Free Real Estate Conference in Montréal | Bâtisseur',
      description: 'Free conferences in Montréal to learn how to buy a duplex or triplex: financing, down payment, mistakes to avoid. 175 attendees in 2026.',
    },
    '/a-propos': {
      title: 'About Bâtisseur, Founded in Montréal in 2026',
      description: 'Bâtisseur, education to buy your first plex in Montréal, founded in 2026 by Serujan Kaneshalingam: our story, our conferences and our approach.',
    },
  },
}

export const urlFor = (lang, path) => {
  const p = lang === 'en' ? (path === '/' ? '/en' : `/en${path}`) : path
  return `${SITE_URL}${p}`
}

// Next.js metadata object for a page
export function pageMetadata(lang, path) {
  const m = PAGES[lang][path]
  const url = urlFor(lang, path)
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: url,
      languages: { 'fr-CA': urlFor('fr', path), 'en-CA': urlFor('en', path), 'x-default': urlFor('fr', path) },
    },
    openGraph: {
      title: m.title,
      description: m.description,
      url,
      siteName: 'Bâtisseur',
      locale: lang === 'fr' ? 'fr_CA' : 'en_CA',
      alternateLocale: lang === 'fr' ? ['en_CA'] : ['fr_CA'],
      type: 'website',
      images: [{ url: OG, width: 1200, height: 630, alt: 'Bâtisseur — Serujan Kaneshalingam' }],
    },
    twitter: { card: 'summary_large_image', title: m.title, description: m.description, images: [OG] },
  }
}

// ── Structured data (schema.org) ──
const ORG_ID = `${SITE_URL}/#organization`
const PERSON_ID = `${SITE_URL}/#serujan`

const organization = () => ({
  '@type': 'EducationalOrganization',
  foundingDate: '2026',
  foundingLocation: 'Montréal, QC',
  '@id': ORG_ID,
  name: 'Bâtisseur',
  alternateName: 'Bâtisseur Immo',
  url: SITE_URL,
  logo: `${SITE_URL}/logo-full.png`,
  image: `${SITE_URL}${OG}`,
  description: 'Éducation en investissement immobilier à Montréal : financement, analyse de plex et structure pour acheter un premier immeuble à revenus.',
  areaServed: { '@type': 'AdministrativeArea', name: 'Québec' },
  address: { '@type': 'PostalAddress', addressLocality: 'Montréal', addressRegion: 'QC', addressCountry: 'CA' },
  founder: { '@id': PERSON_ID },
  sameAs: ['https://www.instagram.com/batisseur.immo/'],
})

const person = () => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Serujan Kaneshalingam',
  jobTitle: 'Fondateur',
  worksFor: { '@id': ORG_ID },
  image: `${SITE_URL}/img/serujan-portrait.jpg`,
  url: urlFor('fr', '/a-propos'),
})

const breadcrumb = (lang, path, name) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: lang === 'fr' ? 'Accueil' : 'Home', item: urlFor(lang, '/') },
    { '@type': 'ListItem', position: 2, name, item: urlFor(lang, path) },
  ],
})

const events = (lang) => [
  {
    '@type': 'Event',
    name: 'Niveau 1 Bâtisseur',
    startDate: '2026-02-28T10:00:00-05:00',
    endDate: '2026-02-28T17:00:00-05:00',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    isAccessibleForFree: true,
    maximumAttendeeCapacity: 300,
    inLanguage: 'fr-CA',
    location: { '@type': 'Place', name: 'Montréal', address: { '@type': 'PostalAddress', streetAddress: '2, rue de la Commune Ouest', addressLocality: 'Montréal', addressRegion: 'QC', addressCountry: 'CA' } },
    organizer: { '@id': ORG_ID },
    performer: { '@id': PERSON_ID },
    image: `${SITE_URL}/img/serujan-walking.jpg`,
    description: lang === 'fr' ? 'Mini-conférence gratuite sur les étapes d’un premier duplex ou triplex.' : 'Free mini-conference on the steps of a first duplex or triplex.',
  },
  {
    '@type': 'Event',
    name: lang === 'fr' ? 'Conférence Bâtisseur' : 'Bâtisseur Conference',
    startDate: '2026-10-04',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    isAccessibleForFree: true,
    inLanguage: 'fr-CA',
    location: { '@type': 'Place', name: 'Montréal', address: { '@type': 'PostalAddress', streetAddress: '417, rue Berri', addressLocality: 'Montréal', addressRegion: 'QC', addressCountry: 'CA' } },
    organizer: { '@id': ORG_ID },
    performer: { '@id': PERSON_ID },
    image: `${SITE_URL}/img/serujan-seated.jpg`,
    description: lang === 'fr' ? 'Conférence gratuite sur le financement, la structure et la planification d’un premier immeuble.' : 'Free conference on financing, structure and planning a first property.',
  },
]

export function jsonLd(lang, path) {
  const t = content[lang]
  const graph = [organization(), person()]
  if (path === '/') {
    graph.push({ '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: 'Bâtisseur', inLanguage: lang === 'fr' ? 'fr-CA' : 'en-CA', publisher: { '@id': ORG_ID } })
    graph.push({
      '@type': 'FAQPage',
      mainEntity: t.home.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    })
  }
  if (path === '/programme') {
    graph.push({
      '@type': 'Course',
      name: 'Bâtisseur Blueprint',
      description: t.program.lead,
      provider: { '@id': ORG_ID },
      inLanguage: 'fr-CA',
    })
    graph.push(breadcrumb(lang, path, t.nav.program))
  }
  if (path === '/conferences') {
    graph.push(...events(lang))
    graph.push({
      '@type': 'VideoObject',
      name: lang === 'fr' ? 'Les conférences Bâtisseur à Montréal' : 'Bâtisseur conferences in Montréal',
      description: t.events.film.lead,
      thumbnailUrl: `${SITE_URL}/video/conference-batisseur-poster.jpg`,
      contentUrl: `${SITE_URL}/video/conference-batisseur.mp4`,
      uploadDate: '2026-12-21',
      duration: 'PT1M21S',
      inLanguage: 'fr-CA',
      publisher: { '@id': ORG_ID },
    })
    graph.push(breadcrumb(lang, path, t.nav.events))
  }
  if (path === '/a-propos') {
    graph.push({ '@type': 'AboutPage', url: urlFor(lang, path), about: { '@id': ORG_ID } })
    graph.push(breadcrumb(lang, path, t.nav.about))
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}
