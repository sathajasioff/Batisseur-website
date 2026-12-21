import Program from '../../../../views/Program.jsx'
import JsonLd from '../../../../site/JsonLd.jsx'
import { pageMetadata } from '../../../../seo.js'

export const metadata = pageMetadata('en', '/programme')

export default function Page() {
  return (
    <>
      <JsonLd lang="en" path="/programme" />
      <Program />
    </>
  )
}
