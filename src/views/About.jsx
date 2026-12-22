'use client'
import { useLang } from '../lang.jsx'
import { landing } from '../landing-content.js'
import { LINKS } from '../config.js'
import { Check } from '../components/ui.jsx'
import Voices from '../components/Voices.jsx'
import { Eyebrow, Title, Pill, FinalCta } from './Home.jsx'

const img = (name) => `/img/${name}`

export default function About() {
  const { t, lang, book } = useLang()
  const a = t.about
  const L = landing[lang]
  return (
    <>
      {/* Hero: centered editorial */}
      <section className="ab-hero">
        <div className="wrap">
          <div className="ab-hero-head">
            <span className="ab-badge"><span className="ab-badge-dot" />{a.badge}</span>
            <h1 className="ab-h1">
              <span className="ab-h1-kicker">{a.eyebrow}</span>
              <span className="ab-h1-title">{a.title[0]}<em>{a.title[1]}</em></span>
            </h1>
            <p className="ab-lead">{a.lead}</p>
            <div className="row-btns center">
              <Pill href={book}>{a.primary}</Pill>
              <Pill to="/conferences" variant="light">{a.secondary}</Pill>
            </div>
          </div>
          <div className="ab-gallery">
            <figure className="ab-g-main">
              <img src={img('serujan-stage.jpg')} alt={a.heroAlt} />
              <figcaption><strong>Serujan Kaneshalingam</strong><span>{a.founder.role}</span></figcaption>
            </figure>
            <img className="ab-g-a" src={img('serujan-walking.jpg')} alt="" />
            <img className="ab-g-b" src={img('conference-room.jpg')} alt={a.roomAlt} />
          </div>
          <div className="ab-stats">
            {a.stats.map((s) => <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="sec sec-alt" id="histoire">
        <div className="wrap ab-story">
          <figure className="ab-story-photo">
            <img src={img('serujan-pointing.jpg')} alt={a.story.photoAlt} loading="lazy" />
          </figure>
          <div>
            <Eyebrow>{a.story.kicker}</Eyebrow>
            <Title parts={a.story.title} />
            <p className="ab-statement">{a.story.statement}</p>
            {a.story.body.map((p) => <p className="founder2-p" key={p}>{p}</p>)}
            <ul className="ab-values">
              {a.values.items.map((v) => <li key={v.title}><Check /><span><strong>{v.title}.</strong> {v.body}</span></li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Timeline 2026 */}
      <section className="sec sec-dark" id="2026">
        <div className="wrap">
          <div className="sec-head">
            <div><Eyebrow light>{a.timeline.kicker}</Eyebrow><Title parts={a.timeline.title} /></div>
            <p>{a.timeline.lead}</p>
          </div>
          <ol className="ab-timeline">
            {a.timeline.items.map((it) => (
              <li className={`tl-item ${it.next ? 'is-next' : ''}`} key={it.title}>
                <span className="tl-dot" />
                <span className="tl-date">{it.date}</span>
                <h3>{it.title}</h3>
                <p>{it.body}</p>
              </li>
            ))}
          </ol>
          <div className="center"><Pill href={LINKS.nextEventList || book} variant="green">{a.timeline.cta}</Pill></div>
        </div>
      </section>

      {/* Beliefs */}
      <section className="sec">
        <div className="wrap ab-beliefs">
          <div className="ab-beliefs-head">
            <Eyebrow>{a.beliefs.kicker}</Eyebrow>
            <Title parts={a.beliefs.title} />
            <p>{a.beliefs.lead}</p>
            <span className="ab-sign">{a.beliefs.sign}</span>
          </div>
          <ol className="ab-belief-list">
            {a.beliefs.items.map((b, i) => (
              <li className="belief" key={b}><span className="ab-bn">0{i + 1}</span><p>{b}</p></li>
            ))}
          </ol>
        </div>
      </section>

      {/* Founder */}
      <section className="sec sec-alt" id="fondateur">
        <div className="wrap founder2">
          <figure className="founder2-photo">
            <img src={img('serujan-seated.jpg')} alt={L.founder.photoAlt} loading="lazy" />
            <figcaption><strong>{a.founder.name}</strong><span>{a.founder.role}</span></figcaption>
          </figure>
          <div>
            <Eyebrow>{a.founder.kicker}</Eyebrow>
            <Title parts={L.founder.title} />
            {L.founder.body.map((p) => <p className="founder2-p" key={p}>{p}</p>)}
            <blockquote className="quote-card">
              <span className="qm">“</span>
              <p>{L.founder.quote}</p>
              <cite>{L.founder.cite}</cite>
            </blockquote>
            <div className="founder2-strip" aria-label={L.founder.gallery}>
              <img src={img('serujan-stage.jpg')} alt="" loading="lazy" />
              <img src={img('award-premier-plex.jpg')} alt="" loading="lazy" />
              <img src={img('award-transformation.jpg')} alt="" loading="lazy" />
            </div>
            <Pill to="/conferences" variant="light">{a.founder.cta}</Pill>
          </div>
        </div>
      </section>

      {/* Offer */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head center-head">
            <div><Eyebrow>{a.offer.kicker}</Eyebrow><Title parts={a.offer.title} /></div>
            <p>{a.offer.lead}</p>
          </div>
          <div className="tiers">
            {L.services.tiers.map((tier, i) => (
              <article className={`tier ${tier.featured ? 'is-featured' : ''}`} key={tier.name}>
                <div className="tier-top">
                  <span className="tier-n">0{i + 1}</span>
                  {tier.featured ? <span className="tier-pop">{L.services.popular}</span> : <span className="tier-tag">{tier.tag}</span>}
                </div>
                <h3>{tier.name}</h3>
                <p>{tier.body}</p>
                <ul>{tier.items.map((x) => <li key={x}><Check />{x}</li>)}</ul>
                {tier.to
                  ? <Pill to={tier.to} variant={tier.featured ? 'green' : 'dark'}>{tier.cta}</Pill>
                  : <Pill href={book} variant={tier.featured ? 'green' : 'dark'}>{tier.cta}</Pill>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <Voices L={L.voices} />

      <FinalCta title={a.final.title} body={a.final.body} cta={a.final.cta} />
    </>
  )
}
