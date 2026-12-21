import Home from '../../views/Home.jsx'
import JsonLd from '../../site/JsonLd.jsx'
import { pageMetadata } from '../../seo.js'

export const metadata = pageMetadata('fr', '/')

export default function Page() {
  return (
    <>
      <JsonLd lang="fr" path="/" />
      <Home />
    </>
  )
}
