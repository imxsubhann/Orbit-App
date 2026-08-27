import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section style={{ paddingTop: 160, paddingBottom: 120, textAlign: 'center' }}>
      <div className="wrap">
        <span className="eyebrow">404</span>
        <h1 style={{ fontSize: 'clamp(32px, 5vw, 52px)', margin: '18px 0' }}>
          This page drifted out of orbit.
        </h1>
        <p style={{ marginBottom: 28 }}>The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn">Back to home →</Link>
      </div>
    </section>
  )
}
