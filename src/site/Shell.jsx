'use client'
import { LangProvider } from '../lang.jsx'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import useReveal from '../components/useReveal.js'

function Reveal() { useReveal(); return null }

export default function Shell({ lang, children }) {
  return (
    <LangProvider lang={lang}>
      <Reveal />
      <Header />
      <main>{children}</main>
      <Footer />
    </LangProvider>
  )
}
