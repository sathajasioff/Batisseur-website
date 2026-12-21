'use client'
import { useEffect, useRef } from 'react'
import { TESTIMONIAL_VIDEOS } from '../config.js'
import { Arrow } from './ui.jsx'

// Video testimonials that glide right → left on their own.
// Pauses on hover, on touch, on keyboard focus, and while a video plays.
// Visitors who reduce motion get a normal scrollable row.
const SPEED = 38 // px per second

export default function Voices({ L, alt = true }) {
  const track = useRef(null)
  const paused = useRef(false)
  const playing = useRef(false)
  const resumeAt = useRef(0)

  useEffect(() => {
    const el = track.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf, last = performance.now(), visible = true
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0 })
    io.observe(el)
    const tick = (now) => {
      const dt = Math.min(64, now - last); last = now
      const n = el.children.length / 2
      const period = n >= 1 ? el.children[n].offsetLeft - el.children[0].offsetLeft : 0
      if (visible && !paused.current && !playing.current && now > resumeAt.current && period > el.clientWidth / 2) {
        el.scrollLeft += (SPEED * dt) / 1000
        if (el.scrollLeft >= period) el.scrollLeft -= period
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [])

  const hold = (ms = 2500) => { resumeAt.current = performance.now() + ms }
  const go = (dir) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('.vc')
    hold(3000)
    el.scrollBy({ left: dir * (card ? card.getBoundingClientRect().width + 20 : 300), behavior: 'smooth' })
  }
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
  }
  const onPlay = (e) => {
    playing.current = true
    document.querySelectorAll('.vc video').forEach((v) => { if (v !== e.currentTarget) v.pause() })
  }
  const onStop = () => {
    playing.current = !!Array.from(document.querySelectorAll('.vc video')).find((v) => !v.paused && !v.ended)
    hold(1500)
  }
  const videos = TESTIMONIAL_VIDEOS.filter(Boolean)
  const loop = [...videos, ...videos]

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
      </div>
      <div
        className="v-track is-auto"
        ref={track}
        tabIndex={0}
        onKeyDown={onKey}
        onMouseEnter={() => { paused.current = true }}
        onMouseLeave={() => { paused.current = false; hold(400) }}
        onFocus={() => { paused.current = true }}
        onBlur={() => { paused.current = false }}
        onPointerDown={() => hold(4000)}
        onWheel={() => hold(2500)}
        onTouchMove={() => hold(4000)}
        aria-label={L.kicker}
      >
        {loop.map((url, i) => {
          const n = (i % videos.length) + 1
          return (
            <article className="vc" key={`${url}-${i}`}>
              <div className="vc-media">
                <video src={`${url}#t=0.5`} controls playsInline preload="metadata" onPlay={onPlay} onPause={onStop} onEnded={onStop} aria-label={`${L.label} ${n}`} />
              </div>
              <div className="vc-cap">
                <strong>{L.label} {String(n).padStart(2, '0')}</strong>
                <span>{L.sub}</span>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
