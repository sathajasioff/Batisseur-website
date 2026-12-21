import Program from '../../../views/Program.jsx'
import JsonLd from '../../../site/JsonLd.jsx'
import { pageMetadata } from '../../../seo.js'

export const metadata = pageMetadata('fr', '/programme')

export default function Page() {
  return (
    <>
      <JsonLd lang="fr" path="/programme" />
      <Program />
    </>
  )
}
