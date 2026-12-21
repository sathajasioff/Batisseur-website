'use client'
import { createContext, useContext } from 'react'
import { usePathname } from 'next/navigation'
import { content } from './content.js'

const LangContext = createContext(null)

// Language comes from the URL: French at /, English under /en.
export function LangProvider({ lang, children }) {
  const pathname = usePathname() || '/'
  const base = lang === 'en' ? '/en' : ''
  const lp = (p = '/') => (p === '/' ? base || '/' : base + p)
  const home = lp('/')
  const alternate = lang === 'en'
    ? (pathname.replace(/^\/en(?=\/|$)/, '') || '/')
    : (pathname === '/' ? '/en' : '/en' + pathname)
  return (
    <LangContext.Provider value={{ lang, t: content[lang], lp, home, alternate }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
