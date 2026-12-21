import About from '../../../views/About.jsx'
import JsonLd from '../../../site/JsonLd.jsx'
import { pageMetadata } from '../../../seo.js'

export const metadata = pageMetadata('fr', '/a-propos')

export default function Page() {
  return (
    <>
      <JsonLd lang="fr" path="/a-propos" />
      <About />
    </>
  )
}
