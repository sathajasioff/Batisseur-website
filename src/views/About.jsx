'use client'
import { useLang } from '../lang.jsx'
import { Portrait } from '../components/Founder.jsx'
import { Kicker, PageHero } from '../components/ui.jsx'
import { FinalCta } from './Home.jsx'
import Voices from '../components/Voices.jsx'
import { landing } from '../landing-content.js'

export default function About() {
  const { t, lang } = useLang()
  const a = t.about
  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} lead={a.lead} />

      <section className="section">
        <div className="container founder">
          <Portrait name={a.founder.name} className="portrait-lg" />
          <div>
            <Kicker>{a.founder.kicker}</Kicker>
            <h2 className="h2">{a.founder.name}</h2>
            <p className="role">{a.founder.role}</p>
            {t.home.founder.body.map((p) => <p className="founder-p" key={p}>{p}</p>)}
            <p className="lead-sm placeholder-text">{a.founder.bio}</p>
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <Kicker>{a.values.kicker}</Kicker>
          <div className="grid-3">
            {a.values.items.map((v) => (
              <div className="pillar" key={v.title}>
                <h3 className="h3">{v.title}</h3>
                <p>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Voices L={landing[lang].voices} />

      <FinalCta title={t.home.final.title} body={t.home.final.body} cta={t.home.final.cta} />
    </>
  )
}
