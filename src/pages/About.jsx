import Reveal from '../components/Reveal'
import './About.css'

const timeline = [
  { year: '2019', event: 'Started as three freelancers sharing a Slack workspace.' },
  { year: '2021', event: 'First embedded engagement — a fintech reconciliation rebuild.' },
  { year: '2023', event: 'Grew to six people; opened up retainer support for past clients.' },
  { year: '2025', event: 'Crossed 38 shipped systems, still no full-time salespeople.' },
]

const principles = [
  { title: 'We say no often', desc: 'Scope creep is the most common cause of a late, over-budget system. We\'d rather cut features than cut corners.' },
  { title: 'You own what we build', desc: 'No vendor lock-in, no proprietary frameworks. Your team can read, run, and extend everything we hand over.' },
  { title: 'Boring technology wins', desc: 'We reach for new tools when they solve a real problem, not to keep our own resumes interesting.' },
]

export default function About() {
  return (
    <>
      <section className="about-hero">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">About the studio</span>
            <h1 className="about-hero__title">
              Six people. No account managers. Just the team that writes the code.
            </h1>
          </Reveal>
          <Reveal delay={100}>
            <p className="about-hero__sub">
              Orbit Labs started because three of us kept getting hired to fix
              systems that a previous vendor had already been paid to build
              correctly. We decided to be the team that gets it right the first time.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="principles">
        <div className="wrap principles__grid">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <div className="principles__item">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="timeline">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Studio history</span>
            <h2 className="section__title">How we got here</h2>
          </Reveal>
          <div className="timeline__list">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 80}>
                <div className="timeline__row">
                  <span className="mono timeline__year">{t.year}</span>
                  <p>{t.event}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
