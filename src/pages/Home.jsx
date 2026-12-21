import { useState } from 'react'
import { useLang } from '../lang.jsx'
import { LINKS, href } from '../config.js'
import { Button, Kicker, Arrow, Check } from '../components/ui.jsx'
import Testimonials from '../components/Testimonials.jsx'
import { FounderHeroCard, Portrait } from '../components/Founder.jsx'
import { Link } from 'react-router-dom'

export default function Home() {
  const { t } = useLang()
  const h = t.home
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <Kicker>{h.eyebrow}</Kicker>
            <h1 className="hero-title">
              {h.title[0]}<em>{h.title[1]}</em>{h.title[2]}
            </h1>
            <p className="lead">{h.lead}</p>
            <div className="hero-actions">
              <Button to="/programme">{h.ctaPrimary}</Button>
              <Button href={href(LINKS.calculator)} variant="ghost">{h.ctaSecondary}</Button>
            </div>
          </div>
          <div className="hero-art"><FounderHeroCard f={h.founder} /></div>
        </div>
      </section>

      <section className="proof">
        <div className="container">
          <p className="proof-title">{h.proof.title}</p>
          <div className="proof-grid">
            {h.proof.items.map((s) => (
              <div className="proof-item" key={s.label}>
                <span className="proof-value">{s.value}</span>
                <span className="proof-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section idea">
        <div className="container idea-grid">
          <div>
            <Kicker>{h.idea.kicker}</Kicker>
            <h2 className="h2 big-quote">« {h.idea.title} »</h2>
          </div>
          <div className="idea-body">
            {h.idea.body.map((p) => <p key={p}>{p}</p>)}
            <div className="punch">
              {h.idea.punch.map((l, i) => <span key={l} className={i === 2 ? 'hl' : ''}>{l}</span>)}
            </div>
          </div>
        </div>
      </section>

      <Testimonials t={h.testimonials} />

      <section className="section band beliefs-band">
        <div className="container">
          <Kicker>{h.beliefs.kicker}</Kicker>
          <h2 className="h2 narrow">{h.beliefs.title}</h2>
          <ol className="beliefs">
            {h.beliefs.items.map((b, i) => (
              <li key={b}><span>{i + 1}</span>{b}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Kicker>{h.audience.kicker}</Kicker>
          <h2 className="h2 narrow">{h.audience.title}</h2>
          <div className="cards-2">
            {h.audience.items.map((a) => (
              <article className="card" key={a.tag}>
                <span className="tag">{a.tag}</span>
                <h3 className="h3">{a.title}</h3>
                <p>{a.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <Kicker>{h.method.kicker}</Kicker>
          <h2 className="h2">{h.method.title}</h2>
          <div className="grid-4">
            {h.method.items.map((m) => (
              <div className="pillar" key={m.n}>
                <span className="pillar-n">{m.n}</span>
                <h3 className="h3">{m.title}</h3>
                <p>{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Kicker>{h.path.kicker}</Kicker>
          <h2 className="h2">{h.path.title}</h2>
          <ol className="path">
            {h.path.items.map((p, i) => (
              <li className={`path-step ${i === h.path.items.length - 1 ? 'is-main' : ''}`} key={p.title}>
                <span className="path-label">{p.step}</span>
                <h3 className="h3">{p.title}</h3>
                <p>{p.body}</p>
                {p.to
                  ? <Link className="text-link" to={p.to}>{p.cta} <Arrow /></Link>
                  : <a className="text-link" href={href(LINKS[p.link])} {...(p.link === 'skool' ? { target: '_blank', rel: 'noopener' } : {})}>{p.cta} <Arrow /></a>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section founder-home">
        <div className="container founder">
          <Portrait name={h.founder.name} className="portrait-lg" />
          <div>
            <Kicker>{h.founder.kicker}</Kicker>
            <h2 className="h2">{h.founder.name}</h2>
            <p className="role">{h.founder.role}</p>
            {h.founder.body.map((p) => <p className="founder-p" key={p}>{p}</p>)}
            <blockquote className="founder-quote">« {h.founder.quote} »<cite>— {h.founder.name}</cite></blockquote>
            <Button to="/a-propos" variant="ghost">{h.founder.cta}</Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="community">
            <div>
              <Kicker>{h.community.kicker}</Kicker>
              <h2 className="h2">{h.community.title}</h2>
              <p className="lead-sm">{h.community.body}</p>
              <Button href={LINKS.skool} target="_blank" rel="noopener">{h.community.cta}</Button>
            </div>
            <div className="community-card">
              <img src={`${import.meta.env.BASE_URL}logo-mark.png`} alt="" className="community-mark" />
              <span className="tag">{h.community.badge}</span>
              <ul className="fit">
                {h.community.points.map((p) => <li key={p}><Check />{p}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="score">
            <div>
              <Kicker>{h.score.kicker}</Kicker>
              <h2 className="h2">{h.score.title}</h2>
              <p className="lead-sm">{h.score.body}</p>
              <Button href={href(LINKS.calculator)}>{h.score.cta}</Button>
            </div>
            <ul className="score-points">
              {h.score.points.map((p, i) => (
                <li key={p}><span>0{i + 1}</span>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>


      <section className="section band">
        <div className="container faq-grid">
          <div>
            <Kicker>{h.faq.kicker}</Kicker>
            <h2 className="h2">{h.faq.title}</h2>
          </div>
          <div className="faq">
            {h.faq.items.map((f) => <FaqItem key={f.q} {...f} />)}
          </div>
        </div>
      </section>

      <FinalCta title={h.final.title} body={h.final.body} cta={h.final.cta} />
    </>
  )
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`faq-item ${open ? 'is-open' : ''}`}>
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span>{q}</span><span className="plus" aria-hidden="true" />
      </button>
      <div className="faq-a"><p>{a}</p></div>
    </div>
  )
}

export function FinalCta({ title, body, cta }) {
  return (
    <section className="section">
      <div className="container">
        <div className="final">
          <h2 className="h2">{title}</h2>
          <p className="lead-sm">{body}</p>
          <Button href={href(LINKS.bookCall)}>{cta}</Button>
        </div>
      </div>
    </section>
  )
}
