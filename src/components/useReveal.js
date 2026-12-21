import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Minimal scroll reveal: elements fade up once as they enter the viewport.
// Cards in the same grid get a small stagger. Respects reduced motion.
const SELECTOR = [
  '.sec-head > *', '.about2-photo', '.about2-text', '.stats2 > div',
  '.exp-card', '.step', '.cmp-col', '.vc', '.tier', '.award', '.case',
  '.founder2-photo', '.founder2 > div > *', '.cta2', '.faq2-item', '.faq-side',
  '.closing > *', '.ev-hero-photos', '.marquee-wrap',
  '.page-hero .container > *', '.card', '.pillar', '.timeline li', '.included li',
  '.past-item', '.score', '.final', '.founder > *', '.idea-grid > *',
].join(',')

export default function useReveal() {
  const { pathname } = useLocation()
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) return

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }
      })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })

    const prep = (root) => {
      root.querySelectorAll(SELECTOR).forEach((el) => {
        if (el.dataset.reveal) return
        el.dataset.reveal = '1'
        // stagger siblings that share the same parent
        const sibs = Array.from(el.parentElement?.children || []).filter((c) => c.matches(SELECTOR))
        const i = Math.max(0, sibs.indexOf(el))
        el.style.setProperty('--d', `${Math.min(i, 6) * 70}ms`)
        el.classList.add('reveal')
        io.observe(el)
      })
    }

    prep(document)
    const mo = new MutationObserver(() => prep(document))
    mo.observe(document.getElementById('root'), { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
  }, [pathname])
}
