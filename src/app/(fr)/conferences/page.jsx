import Events from '../../../views/Events.jsx'
import JsonLd from '../../../site/JsonLd.jsx'
import { pageMetadata } from '../../../seo.js'

export const metadata = pageMetadata('fr', '/conferences')

export default function Page() {
  return (
    <>
      <JsonLd lang="fr" path="/conferences" />
      <Events />
    </>
  )
}
