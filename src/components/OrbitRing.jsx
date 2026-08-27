import './OrbitRing.css'
import { services } from '../data/content'

// Positions around a circle for 4 stages
const angles = [-90, 0, 90, 180]

export default function OrbitRing() {
  return (
    <div className="orbit">
      <div className="orbit__ring">
        <div className="orbit__core">
          <span className="mono">LOOP</span>
        </div>
        {services.map((s, i) => (
          <div
            key={s.tag}
            className="orbit__node"
            style={{ '--angle': `${angles[i]}deg` }}
          >
            <div className="orbit__dot" />
          </div>
        ))}
      </div>

      <ul className="orbit__legend">
        {services.map((s) => (
          <li key={s.tag}>
            <span className="orbit__tag mono">{s.tag}</span>
            <div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
