import { useMemo, useState } from 'react'
import Reveal from '../components/Reveal'
import { projects } from '../data/content'
import './Work.css'

export default function Work() {
  const categories = useMemo(
    () => ['All', ...new Set(projects.map((p) => p.category))],
    []
  )
  const [filter, setFilter] = useState('All')

  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section className="work">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">Selected work</span>
          <h1 className="work__title">Systems we've shipped</h1>
          <p className="work__sub">
            {visible.length} project{visible.length !== 1 ? 's' : ''} — filter by industry.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="work__filters">
            {categories.map((c) => (
              <button
                key={c}
                className={`work__filter mono ${filter === c ? 'is-active' : ''}`}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="work__grid">
          {visible.map((p, i) => (
            <Reveal key={p.id} delay={i * 60} className="work__card-wrap">
              <article className="work__card">
                <div className="work__card-top">
                  <span className="mono work__year">{p.year}</span>
                  <span className="work__category">{p.category}</span>
                </div>
                <h3>{p.name}</h3>
                <p>{p.blurb}</p>
                <div className="work__tags">
                  {p.tags.map((t) => (
                    <span key={t} className="mono work__tag">{t}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
