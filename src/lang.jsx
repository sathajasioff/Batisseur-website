import { createContext, useContext, useEffect, useState } from 'react'
import { content } from './content.js'

const LangContext = createContext(null)

function readSaved() {
  try {
    const v = localStorage.getItem('batisseur-lang')
    return v === 'en' || v === 'fr' ? v : 'fr'
  } catch {
    return 'fr'
  }
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(readSaved)
  useEffect(() => {
    document.documentElement.lang = lang === 'fr' ? 'fr-CA' : 'en-CA'
    try { localStorage.setItem('batisseur-lang', lang) } catch {}
  }, [lang])
  const toggle = () => setLang((l) => (l === 'fr' ? 'en' : 'fr'))
  return (
    <LangContext.Provider value={{ lang, t: content[lang], toggle }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
