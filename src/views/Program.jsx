'use client'
import { useLang } from '../lang.jsx'
import { LINKS, href } from '../config.js'
import { Button, Kicker, PageHero, Check } from '../components/ui.jsx'
import Voices from '../components/Voices.jsx'
import { landing } from '../landing-content.js'

export default function Program() {
  const { t, lang } = useLang()
  const p = t.program
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} lead={p.lead}>
        <Button href={href(LINKS.bookCall)}>{p.cta}</Button>
        <Button href={href(LINKS.calculator)} variant="ghost">{p.ctaSecondary}</Button>
      </PageHero>

      <section className="section">
        <div className="container idea-grid">
          <div>
            <Kicker>{p.why.kicker}</Kicker>
            <h2 className="h2 big-quote">« {p.why.title} »</h2>
          </div>
          <div className="idea-body"><p>{p.why.body}</p></div>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <Kicker>{p.phases.kicker}</Kicker>
          <h2 className="h2">{p.phases.title}</h2>
          <ol className="timeline">
            {p.phases.items.map((s) => (
              <li key={s.n}>
                <span className="tl-n">{s.n}</span>
                <div><h3 className="h3">{s.title}</h3><p>{s.body}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Kicker>{p.included.kicker}</Kicker>
          <h2 className="h2">{p.included.title}</h2>
          <ul className="included">
            {p.included.items.map((i) => <li key={i}><Check />{i}</li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Kicker>{p.who.kicker}</Kicker>
          <div className="cards-2">
            <div className="card fit-yes">
              <h3 className="h3">{p.who.yes.title}</h3>
              <ul className="fit">{p.who.yes.items.map((i) => <li key={i}><Check />{i}</li>)}</ul>
            </div>
            <div className="card fit-no">
              <h3 className="h3">{p.who.no.title}</h3>
              <ul className="fit">{p.who.no.items.map((i) => <li key={i}><Check ok={false} />{i}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <Voices L={landing[lang].voices} />

      <section className="section">
        <div className="container">
          <div className="final">
            <h2 className="h2">{p.deposit.title}</h2>
            <p className="lead-sm">{p.deposit.body}</p>
            <Button href={href(LINKS.bookCall)}>{p.deposit.cta}</Button>
          </div>
        </div>
      </section>
    </>
  )
}
