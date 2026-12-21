import { useLang } from '../lang.jsx'
import { LINKS, href } from '../config.js'
import { Button, Kicker, PageHero, Check } from '../components/ui.jsx'

export default function Events() {
  const { t } = useLang()
  const e = t.events
  return (
    <>
      <PageHero eyebrow={e.eyebrow} title={e.title} lead={e.lead} />

      <section className="section">
        <div className="container">
          <div className="score">
            <div>
              <Kicker>{e.next.kicker}</Kicker>
              <h2 className="h2">{e.next.title}</h2>
              <p className="lead-sm">{e.next.body}</p>
              <Button href={href(LINKS.nextEventList)}>{e.next.cta}</Button>
            </div>
            <div>
              <Kicker>{e.leave.kicker}</Kicker>
              <ul className="included tight">
                {e.leave.items.map((i) => <li key={i}><Check />{i}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Kicker>{e.past.kicker}</Kicker>
          <div className="past">
            {e.past.items.map((ev) => (
              <article className="past-item" key={ev.date}>
                <span className="past-date">{ev.date}</span>
                <h3 className="h3">{ev.name}</h3>
                <p>{ev.place}</p>
                <span className="tag">{ev.detail}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
