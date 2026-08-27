import { useState } from 'react'
import './Accordion.css'

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="accordion">
      {items.map((item, i) => {
        const isOpen = openIndex === i
        return (
          <div className="accordion__item" key={item.q}>
            <button
              className="accordion__trigger"
              onClick={() => setOpenIndex(isOpen ? -1 : i)}
              aria-expanded={isOpen}
            >
              <span>{item.q}</span>
              <span className={`accordion__icon ${isOpen ? 'is-open' : ''}`} aria-hidden="true">+</span>
            </button>
            <div
              className="accordion__panel"
              style={{ maxHeight: isOpen ? '240px' : '0px' }}
            >
              <p>{item.a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
