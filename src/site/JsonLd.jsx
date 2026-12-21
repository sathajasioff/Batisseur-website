import { jsonLd } from '../seo.js'

export default function JsonLd({ lang, path }) {
  const data = JSON.stringify(jsonLd(lang, path)).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: data }} />
}
