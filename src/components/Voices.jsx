'use client'
import { useEffect, useRef } from 'react'
import { TESTIMONIAL_VIDEOS } from '../config.js'
import { Arrow } from './ui.jsx'

// Video testimonials that glide right → left in a seamless loop.
// Moved with a GPU transform (not scrollLeft), so it never stalls on high-DPI screens.
// Pauses only while a video plays; arrows and drag/swipe move it by hand.
const SPEED = 40 // px per second

export default function Voices({ L, alt = true }) {
  const viewport = useRef(null)
  const inner = useRef(null)
  const s = useRef({ offset: 0, nudge: 0, playing: false, dragging: false, holdUntil: 0 })

  useEffect(() => {
    const vp = viewport.current, el = inner.current
    if (!vp || !el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf, last = performance.now(), visible = true
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(vp)
    const period = () => {
      const n = el.children.length / 2
      return n >= 1 ? el.children[n].offsetLeft - el.children[0].offsetLeft : 0
    }
    const tick = (now) => {
      const st = s.current
      const dt = Math.min(64, now - last); last = now
      const p = period()
      if (p > 0) {
        if (st.nudge) { // eased arrow move
          const step = st.nudge * Math.min(1, dt / 120)
          st.offset += step; st.nudge -= step
          if (Math.abs(st.nudge) < 0.5) st.nudge = 0
        } else if (!reduce && visible && !st.playing && !st.dragging && now > st.holdUntil) {
          st.offset += (SPEED * dt) / 1000
        }
        st.offset = ((st.offset % p) + p) % p
        el.style.transform = `translate3d(${-st.offset}px,0,0)`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [])

  const cardStep = () => {
    const c = inner.current?.querySelector('.vc')
    return c ? c.getBoundingClientRect().width + 20 : 300
  }
  const go = (dir) => { const st = s.current; st.nudge += dir * cardStep(); st.holdUntil = performance.now() + 2500 }
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
  }

  // Drag / swipe (ignored on the video controls so play buttons still work)
  const drag = useRef(null)
  const onPointerDown = (e) => {
    if (e.target.closest('video') && e.offsetY > e.target.clientHeight - 60) return
    drag.current = { x: e.clientX, y: e.clientY, start: s.current.offset, moved: false, id: e.pointerId }
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - d.y)) {
      d.moved = true; s.current.dragging = true
      viewport.current.setPointerCapture?.(d.id)
    }
    if (d.moved) s.current.offset = d.start - dx
  }
  const endDrag = () => {
    if (drag.current?.moved) s.current.holdUntil = performance.now() + 1500
    drag.current = null; s.current.dragging = false
  }

  const onPlay = (e) => {
    s.current.playing = true
    document.querySelectorAll('.vc video').forEach((v) => { if (v !== e.currentTarget) v.pause() })
  }
  const onStop = () => {
    s.current.playing = !!Array.from(document.querySelectorAll('.vc video')).find((v) => !v.paused && !v.ended)
    s.current.holdUntil = performance.now() + 1200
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
        className="v-viewport"
        ref={viewport}
        tabIndex={0}
        onKeyDown={onKey}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        aria-label={L.kicker}
      >
        <div className="v-inner" ref={inner}>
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
      </div>
    </section>
  )
}
