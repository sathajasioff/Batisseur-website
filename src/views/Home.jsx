'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useLang } from '../lang.jsx'
import { landing } from '../landing-content.js'
import { LINKS, href } from '../config.js'
import { Arrow, Check } from '../components/ui.jsx'
import Icon from '../components/Icon.jsx'
import Voices from '../components/Voices.jsx'
import GhlForm from '../components/GhlForm.jsx'
import WealthSim from '../components/WealthSim.jsx'
import { homeV2 } from '../home-v2.js'

const img = (name) => `/img/${name}`

export function Eyebrow({ children, light }) {
  return <p className={`eyebrow ${light ? 'is-light' : ''}`}><span />{children}</p>
}

export function Title({ parts, as: Tag = 'h2', className = 'h2' }) {
  return <Tag className={className}>{parts[0]}<em>{parts[1]}</em></Tag>
}

export function Pill({ to, href: url, children, variant = 'dark', ...rest }) {
  const { lp } = useLang()
  const inner = <>{children}<span className="pill-ico"><Arrow /></span></>
  if (to) return <Link className={`pill pill-${variant}`} href={lp(to)} {...rest}>{inner}</Link>
  return <a className={`pill pill-${variant}`} href={url || '#'} {...rest}>{inner}</a>
}

const ext = { target: '_blank', rel: 'noopener' }

export default function Home() {
  const { book, lp } = useLang()
  const { t, lang } = useLang()
  const L = landing[lang]
  const H = homeV2[lang]

  return (
    <>
      {/* Hero */}
      <section className="hero3">
        <div className="hero3-panel">
          <div className="hero2-copy">
            <Link className="badge" href={lp('/conferences')}>
              <b>{L.hero.badge}</b>{L.hero.badgeText}
            </Link>
            <h1 className="h1-wrap">
              <span className="eyebrow"><span />{L.hero.h1}</span>
              <span className="display">{L.hero.title[0]}<em>{L.hero.title[1]}</em></span>
            </h1>
            <p className="lead2">{L.hero.lead}</p>
            <div className="row-btns">
              <Pill href={book}>{L.hero.primary}</Pill>
              <Pill to="/conferences" variant="light">{L.hero.secondary}</Pill>
            </div>
            <ul className="checks">
              {L.hero.checks.map((c) => <li key={c}><Check />{c}</li>)}
            </ul>
            <div className="hero2-proof">
              <div className="faces">
                <img src={img('award-premier-plex.jpg')} alt="" />
                <img src={img('award-capital-100k.jpg')} alt="" />
                <img src={img('award-capital-200k.jpg')} alt="" />
                <img src={img('award-transformation.jpg')} alt="" />
              </div>
              <div><strong>{L.hero.proofValue}</strong><span>{L.hero.proofText}</span></div>
            </div>
          </div>

          <div className="hero3-visual">
            <div className="hero3-glow" aria-hidden="true" />
            <img className="hero3-person" src={img('serujan-cutout.webp')} alt={L.hero.photoAlt} fetchPriority="high" width="746" height="1300" />
            <div className="float h3-pill">{L.hero.cards.pill} <span aria-hidden="true">★</span></div>
            <div className="float h3-score">
              <div className="f-head"><span>{L.hero.cards.score.title}</span><em>{L.hero.cards.score.tag}</em></div>
              <div className="h3-progress"><i /></div>
              <ul>{L.hero.cards.score.rows.map((r, i) => <li key={r} className={i === 2 ? 'is-todo' : ''}><span className="dot" />{r}</li>)}</ul>
            </div>
            <div className="float h3-path">
              <div className="f-head"><span>{L.hero.cards.path.title}</span><em>{L.hero.cards.path.tag}</em></div>
              <div className="f-bars">{[38, 52, 44, 66, 58, 92].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
              <p>↗ {L.hero.cards.path.label}</p>
            </div>
          </div>
        </div>

        <div className="wrap">
          <div className="hero3-bar">
            <p className="hero3-bar-label"><span aria-hidden="true">✦</span>{L.marqueeLabel}</p>
            <div className="marquee" aria-hidden="true">
              <div className="marquee-track">
                {[...L.marquee, ...L.marquee].map((m, i) => <span key={i}>{m}<b>◆</b></span>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wealth simulator */}
      <section className="sec hv-wealth" id="patrimoine">
        <div className="wrap">
          <div className="sec-head">
            <div><Eyebrow>{H.wealth.kicker}</Eyebrow><Title parts={H.wealth.title} /></div>
            <p>{H.wealth.lead}</p>
          </div>
          <WealthSim lang={lang} />
        </div>
      </section>

      {/* About */}
      <section className="sec" id="a-propos">
        <div className="wrap hv-split">
          <figure className="hv-image-panel">
            <img src={img('serujan-stage.jpg')} alt={H.about.photoAlt} loading="lazy" />
            <figcaption className="hv-image-tag">{H.about.tag}</figcaption>
          </figure>
          <div>
            <Eyebrow>{H.about.kicker}</Eyebrow>
            <Title parts={H.about.title} />
            <p className="hv-intro">{H.about.intro}</p>
            {H.about.body.map((p) => <p className="hv-p" key={p}>{p}</p>)}
            <a className="hv-textlink" href="#methode">{H.about.link}</a>
          </div>
        </div>
      </section>

      {/* Positioning (Venn) */}
      <section className="sec hv-band" id="difference">
        <div className="wrap hv-split">
          <div>
            <Eyebrow>{H.positioning.kicker}</Eyebrow>
            <Title parts={H.positioning.title} />
            <p className="hv-intro">{H.positioning.intro}</p>
            <p className="hv-p">{H.positioning.body}</p>
            <div className="hv-points">
              {H.positioning.points.map((pt) => (
                <div key={pt.key}><span className={`hv-dot ${pt.key}`} /><div><strong>{pt.title}</strong><span>{pt.body}</span></div></div>
              ))}
            </div>
            <a className="hv-textlink" href="#methode">{H.positioning.link}</a>
          </div>
          <div className="hv-venn-card">
            <Venn labels={H.positioning.venn} aria={H.positioning.vennLabel} />
            <p>{H.positioning.caption}</p>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="sec hv-band-2" id="expertise">
        <div className="wrap">
          <div className="sec-head">
            <div><Eyebrow>{H.expertise.kicker}</Eyebrow><Title parts={H.expertise.title} /></div>
            <p>{H.expertise.lead}</p>
          </div>
          <div className="hv-expert-grid">
            {H.expertise.items.map((x) => <article className="hv-expert" key={x.title}><h3>{x.title}</h3><p>{x.body}</p></article>)}
          </div>
        </div>
      </section>

      {/* Method */}
      <section className="sec" id="methode">
        <div className="wrap">
          <div className="sec-head">
            <div><Eyebrow>{H.method.kicker}</Eyebrow><Title parts={H.method.title} /></div>
            <p>{H.method.lead}</p>
          </div>
          <div className="hv-pillars">
            {H.method.pillars.map((p, i) => (
              <article className="hv-pillar" key={p.stage}>
                <span className="hv-n">0{i + 1}</span>
                <span className="hv-stage">{p.stage}</span>
                <h3>{p.title[0]}<br />{p.title[1]}</h3>
                <p>{p.body}</p>
                <div className="hv-takeaway"><small>{H.method.goal}</small><strong>{p.goal}</strong></div>
              </article>
            ))}
          </div>
          <div className="hv-method-bottom">
            <p><strong>{H.method.philosophyLabel}</strong> {H.method.philosophy}</p>
            <a className="pill pill-light" href="#programmes">{H.method.cta}<span className="pill-ico"><Arrow /></span></a>
          </div>
        </div>
      </section>

      {/* Audience */}
      <section className="sec hv-band-2" id="pour-qui">
        <div className="wrap">
          <div className="sec-head">
            <div><Eyebrow>{H.audience.kicker}</Eyebrow><Title parts={H.audience.title} /></div>
            <p>{H.audience.lead}</p>
          </div>
          <div className="hv-audience">
            {H.audience.items.map((a) => (
              <article key={a.label}>
                <span className="hv-aud-label">{a.label}</span>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
                <a className="hv-textlink" href={a.to === '#contact' ? book : a.to}>{a.link}</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="sec" id="programmes">
        <div className="wrap">
          <div className="sec-head">
            <div><Eyebrow>{H.programs.kicker}</Eyebrow><Title parts={H.programs.title} /></div>
            <p>{H.programs.lead}</p>
          </div>
          <div className="hv-programs">
            {H.programs.items.map((pr) => (
              <article className={`hv-program ${pr.feature ? 'is-feature' : ''}`} key={pr.title}>
                <div className="hv-program-photo"><img src={img(pr.img)} alt={pr.alt} loading="lazy" /></div>
                <div className="hv-program-copy">
                  <p className="hv-program-type">{pr.type}</p>
                  <h3>{pr.title}</h3>
                  <p>{pr.body}</p>
                  {pr.page
                    ? <Link className="hv-btn" href={lp(pr.page)}>{pr.cta}</Link>
                    : <a className={`hv-btn ${pr.feature ? 'is-green' : ''}`} href={book}>{pr.cta}</a>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem (dark) */}
      <section className="sec hv-eco">
        <div className="wrap hv-split">
          <div>
            <Eyebrow light>{H.ecosystem.kicker}</Eyebrow>
            <Title parts={H.ecosystem.title} />
            <p className="hv-intro">{H.ecosystem.intro}</p>
            <p className="hv-p">{H.ecosystem.body}</p>
          </div>
          <div className="hv-resources">
            {H.ecosystem.items.map((r) => <div key={r.title}><strong>{r.title}</strong><span>{r.body}</span></div>)}
          </div>
        </div>
      </section>

      {/* Client voices: video testimonials */}
      <Voices L={L.voices} />

      {/* Recognition strip */}
      <section className="sec awards-home">
        <div className="wrap">
          <div className="sec-head">
            <div><Eyebrow>{t.events.awards.kicker}</Eyebrow><Title parts={t.events.awards.title} /></div>
            <p>{t.events.awards.lead}</p>
          </div>
          <Awards A={t.events.awards} />
          <div className="center"><Pill to="/conferences" variant="light">{t.nav.events}</Pill></div>
        </div>
      </section>

      {/* Founder spotlight */}
      <section className="sec sec-alt" id="formateur">
        <div className="wrap founder2">
          <figure className="founder2-photo">
            <img src={img('serujan-seated.jpg')} alt={L.founder.photoAlt} loading="lazy" />
            <figcaption><strong>Serujan Kaneshalingam</strong><span>{L.founder.role}</span></figcaption>
          </figure>
          <div>
            <Eyebrow>{L.founder.kicker}</Eyebrow>
            <Title parts={L.founder.title} />
            {L.founder.body.map((p) => <p className="founder2-p" key={p}>{p}</p>)}
            <blockquote className="quote-card">
              <span className="qm">“</span>
              <p>{L.founder.quote}</p>
              <cite>{L.founder.cite}</cite>
            </blockquote>
            <div className="founder2-strip" aria-label={L.founder.gallery}>
              <img src={img('serujan-walking.jpg')} alt="" loading="lazy" />
              <img src={img('serujan-pointing.jpg')} alt="" loading="lazy" />
              <img src={img('serujan-stage.jpg')} alt="" loading="lazy" />
            </div>
            <Pill to="/a-propos" variant="light">{L.founder.cta}</Pill>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sec">
        <div className="wrap">
          <div className="cta2">
            <Eyebrow light>{L.cta.kicker}</Eyebrow>
            <Title parts={L.cta.title} />
            <p>{L.cta.body}</p>
            <div className="row-btns center">
              <Pill href={book} variant="green">{L.cta.primary}</Pill>
              <Pill to="/conferences" variant="ghost">{L.cta.secondary}</Pill>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec" id="faq">
        <div className="wrap faq2">
          <div>
            <Eyebrow>{L.faq.kicker}</Eyebrow>
            <Title parts={L.faq.title} />
            <div className="faq-side">
              <h4>{L.faq.sideTitle}</h4>
              <p>{L.faq.sideBody}</p>
              <Pill href={book}>{L.faq.sideCta}</Pill>
            </div>
          </div>
          <div className="faq2-list">
            {t.home.faq.items.map((f, i) => <FaqItem key={f.q} {...f} defaultOpen={i === 0} />)}
          </div>
        </div>
      </section>

      {/* Contact (GHL form) */}
      <section className="sec sec-alt" id="contact">
        <div className="wrap contact2">
          <div>
            <Eyebrow>{L.contact.kicker}</Eyebrow>
            <Title parts={L.contact.title} />
            <p className="contact2-body">{L.contact.body}</p>
            <ul className="contact2-points">{L.contact.points.map((p) => <li key={p}><Check />{p}</li>)}</ul>
            <div className="contact2-meta">
              <span>{L.contact.place}</span>
              <a href={LINKS.instagram} target="_blank" rel="noopener">@batisseur.immo</a>
              {LINKS.email && <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>}
            </div>
          </div>
          <div className="contact2-form">
            <GhlForm
              lang={lang}
              fallback={
                <div className="contact2-pending">
                  <p>{L.contact.pending}</p>
                  <Pill href={LINKS.instagram} {...ext}>{L.contact.pendingCta}</Pill>
                </div>
              }
            />
          </div>
        </div>
      </section>
    </>
  )
}

function FaqItem({ q, a, defaultOpen }) {
  const [open, setOpen] = useState(!!defaultOpen)
  return (
    <div className={`faq2-item ${open ? 'is-open' : ''}`}>
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span>{q}</span><span className="plus" aria-hidden="true" />
      </button>
      <div className="faq-a"><p>{a}</p></div>
    </div>
  )
}

export function Awards({ A }) {
  return (
    <>
      <div className="awards">
        {A.items.map((a) => (
          <figure className="award" key={a.img}>
            <img src={img(a.img)} alt={`${a.club} · ${a.title}`} loading="lazy" />
            <figcaption>
              <span>{a.club}</span>
              <strong>{a.title}</strong>
              <em>{a.sub}</em>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="awards-note">{A.note}</p>
    </>
  )
}

export function FinalCta({ title, body, cta }) {
  const { book } = useLang()
  return (
    <section className="sec">
      <div className="wrap">
        <div className="cta2">
          <h2 className="h2">{title}</h2>
          <p>{body}</p>
          <div className="row-btns center"><Pill href={book} variant="green">{cta}</Pill></div>
        </div>
      </div>
    </section>
  )
}

function Venn({ labels, aria }) {
  return (
    <svg className="hv-venn" viewBox="0 0 520 470" role="img" aria-label={aria}>
      <circle cx="190" cy="165" r="140" fill="#619bc3" fillOpacity=".22" stroke="#619bc3" strokeWidth="1.5" />
      <circle cx="330" cy="165" r="140" fill="#469f43" fillOpacity=".24" stroke="#469f43" strokeWidth="1.5" />
      <circle cx="260" cy="285" r="140" fill="#c89b4f" fillOpacity=".24" stroke="#c89b4f" strokeWidth="1.5" />
      <text x="160" y="128" textAnchor="middle" className="v-t v-edu"><tspan x="160">{labels[0][0]}</tspan><tspan x="160" dy="22">{labels[0][1]}</tspan></text>
      <text x="362" y="128" textAnchor="middle" className="v-t v-fin"><tspan x="362">{labels[1][0]}</tspan><tspan x="362" dy="22">{labels[1][1]}</tspan></text>
      <text x="260" y="352" textAnchor="middle" className="v-t v-ter"><tspan x="260">{labels[2][0]}</tspan><tspan x="260" dy="22">{labels[2][1]}</tspan></text>
      <g transform="translate(196 186)">
        <rect width="128" height="50" rx="12" fill="#122016" />
        <rect x="16" y="15" width="7" height="20" rx="1" fill="#0b8f06" />
        <text x="76" y="31" textAnchor="middle" className="v-brand">BÂTISSEUR</text>
      </g>
    </svg>
  )
}
