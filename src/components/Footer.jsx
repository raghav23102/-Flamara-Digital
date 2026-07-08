import { Link } from 'react-router-dom'
import { Globe, Mail, MessageSquare, ArrowRight } from 'lucide-react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer bg-surface">
      <div className="container footer-container">
        <div className="footer-brand">
          <img src="/Flamara Digital logo.png" alt="Flamara Digital Logo" className="footer-logo-img mb-4" />
          <p className="text-muted mb-4">
            Premium digital books and professional learning resources for students, engineers, developers, and technology enthusiasts.
          </p>
          <div className="social-links">
            <a href="#" className="social-link" aria-label="Website"><Globe size={20} /></a>
            <a href="mailto:support@flamaradigital.online" className="social-link" aria-label="Email"><Mail size={20} /></a>
            <a href="/contact" className="social-link" aria-label="Contact"><MessageSquare size={20} /></a>
          </div>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Legal</h4>
          <ul>
            <li><Link to="/terms">Terms &amp; Conditions</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/refund">Refund Policy</Link></li>
          </ul>
        </div>

        <div className="footer-newsletter">
          <h4>Newsletter</h4>
          <p className="text-muted mb-4">Get updates on new products and upcoming releases.</p>
          <form className="newsletter-form flex" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your email" className="newsletter-input" required />
            <button type="submit" className="btn btn-primary newsletter-btn" aria-label="Subscribe"><ArrowRight size={18} /></button>
          </form>
          <p className="newsletter-note text-muted">No spam. Unsubscribe anytime.</p>
        </div>
      </div>
      <div className="footer-bottom text-center text-muted">
        <div className="footer-bottom-inner container">
          <p>&copy; {new Date().getFullYear()} Flamara Digital. All rights reserved.</p>
          <div className="footer-legal-links">
            <Link to="/terms">Terms</Link>
            <Link to="/privacy">Privacy</Link>
            <Link to="/refund">Refund</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
