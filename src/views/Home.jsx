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
  const { book } = useLang()
  const { t, lang } = useLang()
  const L = landing[lang]

  return (
    <>
      {/* Hero */}
      <section className="hero3">
        <div className="hero3-panel">
          <div className="hero2-copy">
            <a className="badge" href={LINKS.skool} {...ext}>
              <b>{L.hero.badge}</b>{L.hero.badgeText}
            </a>
            <h1 className="h1-wrap">
              <span className="eyebrow"><span />{L.hero.h1}</span>
              <span className="display">{L.hero.title[0]}<em>{L.hero.title[1]}</em></span>
            </h1>
            <p className="lead2">{L.hero.lead}</p>
            <div className="row-btns">
              <Pill href={book}>{L.hero.primary}</Pill>
              <Pill href={LINKS.skool} variant="light" {...ext}>{L.hero.secondary}</Pill>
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

      {/* About */}
      <section className="sec" id="a-propos">
        <div className="wrap about2">
          <div>
            <Eyebrow>{L.about.kicker}</Eyebrow>
            <Title parts={L.about.title} />
            <img className="about2-photo" src={img('serujan-stage.jpg')} alt={L.about.photoAlt} loading="lazy" />
          </div>
          <div className="about2-text">
            <h3>{L.about.statement}</h3>
            <p>{L.about.body}</p>
            <a className="pill pill-light" href="#formateur" onClick={(e) => { e.preventDefault(); document.getElementById('formateur')?.scrollIntoView({ behavior: 'smooth' }) }}>
              {L.about.link}<span className="pill-ico"><Arrow /></span>
            </a>
          </div>
        </div>
        <div className="wrap stats2">
          {L.about.stats.map((s) => (
            <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>
          ))}
        </div>
      </section>

      {/* Expertise */}
      <section className="sec sec-alt" id="expertise">
        <div className="wrap">
          <div className="sec-head">
            <div><Eyebrow>{L.expertise.kicker}</Eyebrow><Title parts={L.expertise.title} /></div>
            <p>{L.expertise.lead}</p>
          </div>
          <div className="exp-grid">
            {L.expertise.items.map((it, i) => (
              <article className="exp-card" key={it.title}>
                <div className="exp-top"><span className="exp-ico"><Icon name={it.icon} /></span><span className="exp-n">0{i + 1}</span></div>
                <h3>{it.title}</h3>
                <p>{it.body}</p>
              </article>
            ))}
            <article className="exp-card exp-callout">
              <img src={img('serujan-pointing.jpg')} alt="" loading="lazy" />
              <div>
                <p className="exp-k">{L.expertise.callout.kicker}</p>
                <h3>{L.expertise.callout.title}</h3>
                <Pill href={href(LINKS.calculator)} variant="light">{L.expertise.callout.cta}</Pill>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Approach (dark) */}
      <section className="sec sec-dark" id="methode">
        <div className="wrap">
          <div className="sec-head">
            <div><Eyebrow light>{L.approach.kicker}</Eyebrow><Title parts={L.approach.title} /></div>
            <p>{L.approach.lead}</p>
          </div>
          <div className="steps">
            {L.approach.steps.map((s, i) => (
              <article className="step" key={s.title}>
                <span className="step-n">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <div className="step-take"><small>{L.approach.takeaway}</small><span>{s.take}</span></div>
              </article>
            ))}
          </div>
          <div className="center"><Pill href={book} variant="green">{L.approach.cta}</Pill></div>
        </div>
      </section>

      {/* Comparison */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head center-head">
            <div><Eyebrow>{L.compare.kicker}</Eyebrow><Title parts={L.compare.title} /></div>
          </div>
          <div className="compare">
            <div className="cmp-col">
              <h3>{L.compare.left}</h3>
              <ul>{L.compare.rows.map((r) => <li key={r[0]}><Check ok={false} />{r[0]}</li>)}</ul>
            </div>
            <div className="cmp-col is-us">
              <div className="cmp-head"><h3>{L.compare.right}</h3><span>{L.compare.badge}</span></div>
              <ul>{L.compare.rows.map((r) => <li key={r[1]}><Check />{r[1]}</li>)}</ul>
            </div>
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

      {/* Services / programs */}
      <section className="sec" id="programmes">
        <div className="wrap">
          <div className="sec-head center-head">
            <div><Eyebrow>{L.services.kicker}</Eyebrow><Title parts={L.services.title} /></div>
            <p>{L.services.lead}</p>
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
                  : <Pill href={href(LINKS[tier.link])} variant={tier.featured ? 'green' : 'dark'} {...(tier.link === 'skool' ? ext : {})}>{tier.cta}</Pill>}
              </article>
            ))}
          </div>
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
              <Pill href={LINKS.skool} variant="ghost" {...ext}>{L.cta.secondary}</Pill>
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
                  <Pill href={LINKS.skool} {...ext}>{L.contact.pendingCta}</Pill>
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
