import About from '../../../../views/About.jsx'
import JsonLd from '../../../../site/JsonLd.jsx'
import { pageMetadata } from '../../../../seo.js'

export const metadata = pageMetadata('en', '/a-propos')

export default function Page() {
  return (
    <>
      <JsonLd lang="en" path="/a-propos" />
      <About />
    </>
  )
}
