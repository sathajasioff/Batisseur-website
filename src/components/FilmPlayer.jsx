'use client'
import { useRef, useState } from 'react'

// Large 16:9 player with a cover image and a play button; native controls after start.
export default function FilmPlayer({ src, poster, label, play }) {
  const v = useRef(null)
  const [started, setStarted] = useState(false)
  const start = () => { setStarted(true); requestAnimationFrame(() => v.current?.play().catch(() => {})) }
  return (
    <div className={`film ${started ? 'is-on' : ''}`}>
      <video ref={v} src={src} poster={poster} controls={started} playsInline preload="none" aria-label={label} />
      {!started && (
        <button className="film-play" onClick={start} aria-label={play}>
          <span className="film-btn"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span>
          <span className="film-txt">{play}</span>
        </button>
      )}
    </div>
  )
}
