import { useRef } from 'react'
import { TESTIMONIAL_VIDEOS } from '../config.js'
import { Kicker, Arrow } from './ui.jsx'

export default function Testimonials({ t }) {
  const track = useRef(null)
  const go = (dir) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('.tm')
    const step = card ? card.getBoundingClientRect().width + 20 : 300
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
  }
  const videos = TESTIMONIAL_VIDEOS.filter(Boolean)
  return (
    <section className="section testimonials" id="temoignages">
      <div className="container">
        <div className="tm-head">
          <div>
            <Kicker>{t.kicker}</Kicker>
            <h2 className="h2">{t.title}</h2>
            <p className="lead-sm">{t.lead}</p>
          </div>
          <div className="tm-nav">
            <button onClick={() => go(-1)} aria-label={t.prev}><Arrow /></button>
            <button onClick={() => go(1)} aria-label={t.next}><Arrow /></button>
          </div>
        </div>
      </div>
      <div className="tm-track" ref={track} tabIndex={0} onKeyDown={onKey} aria-label={t.title}>
        {videos.map((url, i) => (
          <div className="tm" key={url}>
            <video
              src={`${url}#t=0.5`}
              controls
              playsInline
              preload="metadata"
              aria-label={`${t.placeholder} ${i + 1}`}
              onPlay={(e) => {
                document.querySelectorAll('.tm video').forEach((v) => { if (v !== e.currentTarget) v.pause() })
              }}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
