import { useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import OrbitRing from '../components/OrbitRing'
import Accordion from '../components/Accordion'
import { stats, testimonials, faqs } from '../data/content'
import './Home.css'

export default function Home() {
  const [active, setActive] = useState(0)

  return (
    <>
      <section className="hero">
        <div className="wrap hero__inner">
          <Reveal>
            <span className="eyebrow">Product &amp; infrastructure studio</span>
            <h1 className="hero__title">
              We build software<br />that stays up<br />on the day it matters.
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="hero__sub">
              Orbit Labs is a six-person studio that designs, builds, and operates
              production systems for teams who can't afford a quiet launch to
              turn into a loud outage.
            </p>
            <div className="hero__cta">
              <Link to="/contact" className="btn">Start a project →</Link>
              <Link to="/work" className="btn outline">See the work</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="stats">
        <div className="wrap stats__grid">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div className="stats__item">
                <div className="stats__value mono">{s.value}</div>
                <div className="stats__label">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="process">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">How we work</span>
            <h2 className="section__title">A loop, not a waterfall.</h2>
          </Reveal>
          <Reveal delay={100}>
            <OrbitRing />
          </Reveal>
        </div>
      </section>

      <section className="testimonials">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Client notes</span>
            <h2 className="section__title">What it's like to work with us</h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="testimonials__card">
              <p className="testimonials__quote">"{testimonials[active].quote}"</p>
              <div className="testimonials__byline mono">
                {testimonials[active].name} — {testimonials[active].role}
              </div>
              <div className="testimonials__dots">
                {testimonials.map((t, i) => (
                  <button
                    key={t.name}
                    className={`testimonials__dot ${i === active ? 'is-active' : ''}`}
                    onClick={() => setActive(i)}
                    aria-label={`Show testimonial ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="faq">
        <div className="wrap faq__grid">
          <Reveal>
            <span className="eyebrow">Questions</span>
            <h2 className="section__title">Before you reach out</h2>
            <p className="faq__sub">
              If your question isn't here, the contact form goes straight to us — no
              ticketing queue.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </section>

      <section className="cta">
        <div className="wrap cta__inner">
          <Reveal>
            <h2 className="section__title">Have a system that needs to hold up?</h2>
            <Link to="/contact" className="btn">Tell us about it →</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
