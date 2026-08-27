import { useState } from 'react'
import Reveal from '../components/Reveal'
import './Contact.css'

const BUDGETS = ['< $10k', '$10k – $30k', '$30k – $75k', '$75k+']

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Tell us your name.'
  if (!values.email.trim()) {
    errors.email = 'We need an email to reply to.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "That doesn't look like a valid email."
  }
  if (!values.message.trim()) {
    errors.message = "What's the project about?"
  } else if (values.message.trim().length < 20) {
    errors.message = `A few more details would help (${values.message.trim().length}/20 chars).`
  }
  return errors
}

const initial = { name: '', email: '', budget: BUDGETS[0], message: '' }

export default function Contact() {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | sent

  const handleChange = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }))
  }

  const handleBlur = (field) => () => {
    setTouched((t) => ({ ...t, [field]: true }))
    setErrors(validate({ ...values }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    setTouched({ name: true, email: true, message: true })
    if (Object.keys(nextErrors).length > 0) return

    setStatus('submitting')
    // Simulated submit — swap for a real endpoint (Formspree, your API, etc.)
    setTimeout(() => {
      setStatus('sent')
    }, 900)
  }

  if (status === 'sent') {
    return (
      <section className="contact">
        <div className="wrap contact__sent">
          <Reveal>
            <span className="eyebrow">Message sent</span>
            <h1 className="contact__title">Got it, {values.name.split(' ')[0]}.</h1>
            <p className="contact__sub">
              We reply to every message within two business days. In the meantime,
              feel free to look through recent work.
            </p>
            <button className="btn outline" onClick={() => { setValues(initial); setTouched({}); setStatus('idle') }}>
              Send another message
            </button>
          </Reveal>
        </div>
      </section>
    )
  }

  return (
    <section className="contact">
      <div className="wrap contact__grid">
        <Reveal>
          <span className="eyebrow">Get in touch</span>
          <h1 className="contact__title">Tell us what you're building.</h1>
          <p className="contact__sub">
            The more specific, the faster we can tell you whether we're a fit —
            and if we're not, we'll usually know who to point you to.
          </p>
          <ul className="contact__facts mono">
            <li>Reply time: <span>&lt; 2 business days</span></li>
            <li>Studio size: <span>6 people</span></li>
            <li>Currently: <span>Booking Q1 2027</span></li>
          </ul>
        </Reveal>

        <Reveal delay={100}>
          <form className="contact__form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                value={values.name}
                onChange={handleChange('name')}
                onBlur={handleBlur('name')}
                placeholder="Jordan Reyes"
              />
              {touched.name && errors.name && <span className="field__error">{errors.name}</span>}
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={values.email}
                onChange={handleChange('email')}
                onBlur={handleBlur('email')}
                placeholder="jordan@company.com"
              />
              {touched.email && errors.email && <span className="field__error">{errors.email}</span>}
            </div>

            <div className="field">
              <label htmlFor="budget">Estimated budget</label>
              <select id="budget" value={values.budget} onChange={handleChange('budget')}>
                {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>

            <div className="field">
              <label htmlFor="message">Project details</label>
              <textarea
                id="message"
                rows={5}
                value={values.message}
                onChange={handleChange('message')}
                onBlur={handleBlur('message')}
                placeholder="What are you building, and what's the timeline?"
              />
              {touched.message && errors.message && <span className="field__error">{errors.message}</span>}
            </div>

            <button className="btn" type="submit" disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Sending…' : 'Send message →'}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
