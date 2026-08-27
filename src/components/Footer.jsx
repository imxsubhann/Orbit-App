import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div>
          <div className="footer__brand mono">ORBIT LABS</div>
          <p className="footer__tag">Small studio. Systems that hold up.</p>
        </div>
        <div className="footer__links">
          <Link to="/work">Work</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="footer__meta mono">© {new Date().getFullYear()} — Built with React</div>
      </div>
    </footer>
  )
}
