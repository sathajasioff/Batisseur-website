import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { LangProvider } from './lang.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Program from './pages/Program.jsx'
import Events from './pages/Events.jsx'
import About from './pages/About.jsx'
import useReveal from './components/useReveal.js'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  useReveal()
  return null
}

export default function App() {
  return (
    <LangProvider>
      <ScrollTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/programme" element={<Program />} />
          <Route path="/conferences" element={<Events />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </LangProvider>
  )
}
