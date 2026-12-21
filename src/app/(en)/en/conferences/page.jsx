import Events from '../../../../views/Events.jsx'
import JsonLd from '../../../../site/JsonLd.jsx'
import { pageMetadata } from '../../../../seo.js'

export const metadata = pageMetadata('en', '/conferences')

export default function Page() {
  return (
    <>
      <JsonLd lang="en" path="/conferences" />
      <Events />
    </>
  )
}
