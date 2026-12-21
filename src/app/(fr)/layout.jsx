import Root, { baseMetadata, viewport } from '../../site/Root.jsx'

export const metadata = baseMetadata
export { viewport }

export default function Layout({ children }) {
  return <Root lang="fr">{children}</Root>
}
