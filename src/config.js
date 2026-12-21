// ─────────────────────────────────────────────────────────────
// Bâtisseur — site settings
// Fill in every value marked TODO before launch.
// An empty link ("") hides nothing: buttons fall back to "#".
// ─────────────────────────────────────────────────────────────

export const LINKS = {
  // Free Skool community and its classroom (member area)
  skool: 'https://www.skool.com/niveau-1-batisseur-4011',
  members: 'https://www.skool.com/niveau-1-batisseur-4011/classroom',
  // TODO: booking page for a call with the team (GHL calendar)
  bookCall: '',
  // TODO: Le Score Bâtisseur calculator page
  calculator: '',
  // TODO: form to be notified of the next conference
  nextEventList: '',
  // TODO: Instagram and Facebook pages
  instagram: 'https://www.instagram.com/batisseur.immo/',
  facebook: '',
  // TODO: contact email shown in the footer
  email: '',
}

// Video testimonials from conference participants (hosted on GHL / LeadConnector)
export const TESTIMONIAL_VIDEOS = [
  'https://files.leadconnectorhq.com/file/6abea88e1325c552eece6602/testimonial-6-1.mp4',
  'https://files.leadconnectorhq.com/file/6abea88e17f6f30939b8797a/testimonial-1-1.mp4',
  'https://files.leadconnectorhq.com/file/6abea88e10ee4f15561c43a1/testimonial-2-1.mp4',
  'https://files.leadconnectorhq.com/file/6abea88eff15fe1a4a2166dc/testimonial-5-1.mp4',
  'https://files.leadconnectorhq.com/file/6abea88e8807113c2d250e22/testimonial-3-1.mp4',
  'https://files.leadconnectorhq.com/file/6aa81f94866e1934949e4fc4/temoignage-14.mp4',
  'https://files.leadconnectorhq.com/file/6aa81f9449f830e49b1f40b8/temoignage-15.mp4',
]

// TODO: founder photo (put the file in /public and write its path, e.g. '/serujan.jpg')
export const FOUNDER_PHOTO = '/img/serujan-portrait.jpg'

export const href = (url) => url || '#'

// GoHighLevel forms (one per language).
// Paste the form ID from GHL (Sites → Forms → Integrate → the id in the iframe src,
// e.g. https://api.leadconnectorhq.com/widget/form/AbC123 → 'AbC123'), and the height GHL shows.
export const GHL_FORMS = {
  fr: { id: '', height: 760, name: 'Bâtisseur — Contact (FR)' },
  en: { id: '', height: 760, name: 'Bâtisseur — Contact (EN)' },
}
