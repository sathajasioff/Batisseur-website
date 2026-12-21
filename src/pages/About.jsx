import { useLang } from '../lang.jsx'
import { FOUNDER_PHOTO } from '../config.js'
import { Kicker, PageHero } from '../components/ui.jsx'
import { FinalCta } from './Home.jsx'

export default function About() {
  const { t } = useLang()
  const a = t.about
  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} lead={a.lead} />

      <section className="section">
        <div className="container founder">
          <div className="founder-photo">
            {FOUNDER_PHOTO ? <img src={FOUNDER_PHOTO} alt={a.founder.name} /> : <span>{a.founder.photo}</span>}
          </div>
          <div>
            <Kicker>{a.founder.kicker}</Kicker>
            <h2 className="h2">{a.founder.name}</h2>
            <p className="role">{a.founder.role}</p>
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

      <FinalCta title={t.home.final.title} body={t.home.final.body} cta={t.home.final.cta} />
    </>
  )
}
