'use client'
import { useRef } from 'react'
import { TESTIMONIAL_VIDEOS } from '../config.js'
import { Arrow } from './ui.jsx'

// Video testimonials, contained in the page grid (no left gap, no bleed).
export default function Voices({ L, alt = true }) {
  const track = useRef(null)
  const go = (dir) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('.vc')
    el.scrollBy({ left: dir * (card ? card.getBoundingClientRect().width + 20 : 300), behavior: 'smooth' })
  }
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
  }
  const pauseOthers = (e) => document.querySelectorAll('.vc video').forEach((v) => { if (v !== e.currentTarget) v.pause() })
  return (
    <section className={`sec voices ${alt ? 'sec-alt' : ''}`} id="temoignages">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow"><span />{L.kicker}</p>
            <h2 className="h2">{L.title[0]}<em>{L.title[1]}</em></h2>
            <p className="voices-lead">{L.lead}</p>
          </div>
          <div className="voices-side">
            <div className="rating"><strong>{L.boxValue}</strong><span>{L.boxText}</span></div>
            <div className="arrows">
              <button onClick={() => go(-1)} aria-label={L.prev}><Arrow /></button>
              <button onClick={() => go(1)} aria-label={L.next}><Arrow /></button>
            </div>
          </div>
        </div>
        <div className="v-track" ref={track} tabIndex={0} onKeyDown={onKey} aria-label={L.kicker}>
          {TESTIMONIAL_VIDEOS.filter(Boolean).map((url, i) => (
            <article className="vc" key={url}>
              <div className="vc-media">
                <video src={`${url}#t=0.5`} controls playsInline preload="metadata" onPlay={pauseOthers} aria-label={`${L.label} ${i + 1}`} />
              </div>
              <div className="vc-cap">
                <strong>{L.label} {String(i + 1).padStart(2, '0')}</strong>
                <span>{L.sub}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
