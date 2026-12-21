import { FOUNDER_PHOTO } from '../config.js'

// Founder portrait: shows the photo once FOUNDER_PHOTO is set in config.js,
// otherwise a branded monogram card.
export function Portrait({ name, className = '' }) {
  return (
    <div className={`portrait ${className}`}>
      {FOUNDER_PHOTO
        ? <img src={`${import.meta.env.BASE_URL}${FOUNDER_PHOTO.replace(/^\//, '')}`} alt={name} />
        : <div className="portrait-ph"><span>SK</span></div>}
    </div>
  )
}

export function FounderHeroCard({ f }) {
  return (
    <figure className="founder-card">
      <Portrait name={f.name} />
      <figcaption>
        <img className="founder-card-mark" src={`${import.meta.env.BASE_URL}logo-mark.png`} alt="" />
        <div>
          <strong>{f.name}</strong>
          <span>{f.badge}</span>
        </div>
      </figcaption>
      <div className="founder-chip">{f.card}</div>
    </figure>
  )
}
