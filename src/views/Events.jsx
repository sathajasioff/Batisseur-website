'use client'
import { useLang } from '../lang.jsx'
import { landing } from '../landing-content.js'
import { LINKS, href } from '../config.js'
import { Check } from '../components/ui.jsx'
import Voices from '../components/Voices.jsx'
import FilmPlayer from '../components/FilmPlayer.jsx'
import { Eyebrow, Title, Pill, Awards, FinalCta } from './Home.jsx'

const img = (name) => `/img/${name}`
const ext = { target: '_blank', rel: 'noopener' }

export default function Events() {
  const { t, lang, book } = useLang()
  const e = t.events
  return (
    <>
      <section className="ab-hero ev-hero2">
        <div className="wrap">
          <div className="ab-hero-head">
            <span className="ab-badge"><span className="ab-badge-dot" />{e.badge}</span>
            <h1 className="ab-h1">
              <span className="ab-h1-kicker">{e.eyebrow}</span>
              <span className="ab-h1-title">{e.title[0]}<em>{e.title[1]}</em></span>
            </h1>
            <p className="ab-lead">{e.lead}</p>
            <div className="row-btns center">
              <Pill href={LINKS.nextEventList || book}>{e.primary}</Pill>
              <Pill href={book} variant="light">{e.secondary}</Pill>
            </div>
          </div>
          <div className="ab-gallery">
            <figure className="ab-g-main">
              <video src="/video/conference-loop.mp4" poster="/video/conference-loop-poster.jpg" autoPlay muted loop playsInline preload="metadata" aria-label={e.heroAlt} />
              <a className="ev-watch" href="#video">
                <span className="ev-watch-btn"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span>
                <span><strong>{e.watch}</strong><small>1 min 21 s</small></span>
              </a>
              <figcaption className="ev-live"><span className="ev-live-dot" />{e.loopCaption}</figcaption>
            </figure>
            <img className="ab-g-a" src={img('award-premier-plex.jpg')} alt="" />
            <img className="ab-g-b" src={img('conference-room.jpg')} alt={e.roomAlt} />
          </div>
          <div className="ab-stats">
            {e.stats.map((st) => <div key={st.label}><strong>{st.value}</strong><span>{st.label}</span></div>)}
          </div>
        </div>
      </section>

      <section className="sec film-sec" id="video">
        <div className="wrap">
          <div className="sec-head">
            <div><Eyebrow>{e.film.kicker}</Eyebrow><Title parts={e.film.title} /></div>
            <p>{e.film.lead}</p>
          </div>
          <FilmPlayer src="/video/conference-batisseur.mp4" poster="/video/conference-batisseur-poster.jpg" label={e.film.label} play={e.film.play} />
        </div>
      </section>

      <section className="sec sec-alt" id="etudes-de-cas">
        <div className="wrap">
          <div className="sec-head">
            <div><Eyebrow>{e.cases.kicker}</Eyebrow><Title parts={e.cases.title} /></div>
            <p>{e.cases.lead}</p>
          </div>
          <div className="cases">
            {e.cases.items.map((c, i) => (
              <article className={`case ${i % 2 ? 'is-flip' : ''}`} key={c.name}>
                <div className="case-photo">
                  <img src={img(c.img)} alt={c.alt} loading="lazy" />
                  <span className="case-date">{c.date}</span>
                </div>
                <div className="case-body">
                  <p className="case-tag">{c.tag}</p>
                  <h3>{c.name}</h3>
                  <p className="case-place">{c.place}</p>
                  <p className="case-text">{c.body}</p>
                  <div className="case-metrics">
                    {c.metrics.map((m) => <div key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>)}
                  </div>
                  <p className="case-k">{e.cases.covered}</p>
                  <ul>{c.points.map((p) => <li key={p}><Check />{p}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div><Eyebrow>{e.awards.kicker}</Eyebrow><Title parts={e.awards.title} /></div>
            <p>{e.awards.lead}</p>
          </div>
          <Awards A={e.awards} />
        </div>
      </section>

      <Voices L={landing[lang].voices} />

      <section className="sec">
        <div className="wrap">
          <div className="score">
            <div>
              <p className="kicker"><span className="kicker-dot" />{e.next.kicker}</p>
              <h2 className="h2">{e.next.title}</h2>
              <p className="lead-sm">{e.next.body}</p>
              <Pill href={LINKS.nextEventList || book} variant="green">{e.next.cta}</Pill>
            </div>
            <div>
              <p className="kicker"><span className="kicker-dot" />{e.leave.kicker}</p>
              <ul className="included tight">{e.leave.items.map((i) => <li key={i}><Check />{i}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <FinalCta title={t.home.final.title} body={t.home.final.body} cta={t.home.final.cta} />
    </>
  )
}
