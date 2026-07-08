import { useState } from 'react'
import { Mail, Clock, MapPin, Send } from 'lucide-react'
import './StaticPage.css'

const Contact = () => {
  const [submitted, setSubmitted] = useState(false)
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true) }

  return (
    <div className="static-page animate-fade-in">
      <div className="static-hero">
        <div className="container">
          <p className="section-tag">Get in Touch</p>
          <h1 className="static-hero-title">Contact Us</h1>
          <p className="static-hero-sub">Have a question or need support? We're here to help — typically within 24 hours.</p>
        </div>
      </div>

      <div className="container static-content">
        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-info-col">
            <h2 className="mb-6">How to Reach Us</h2>
            <div className="contact-info-card">
              <div className="contact-info-item">
                <div className="contact-icon-wrap"><Mail size={20} /></div>
                <div>
                  <p className="contact-info-label">Email Support</p>
                  <p className="contact-info-val">support@flamaradigital.online</p>
                  <p className="text-muted contact-info-note">For order queries, downloads, and general questions.</p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-icon-wrap"><Clock size={20} /></div>
                <div>
                  <p className="contact-info-label">Response Time</p>
                  <p className="contact-info-val">Within 24 Hours</p>
                  <p className="text-muted contact-info-note">Monday – Saturday, 9am – 6pm IST.</p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-icon-wrap"><MapPin size={20} /></div>
                <div>
                  <p className="contact-info-label">Location</p>
                  <p className="contact-info-val">India</p>
                  <p className="text-muted contact-info-note">Serving customers globally.</p>
                </div>
              </div>
            </div>

            <div className="contact-faq-link">
              <p className="text-muted">Looking for quick answers? Visit our</p>
              <a href="/faq" className="link-primary">Frequently Asked Questions →</a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-col">
            {submitted ? (
              <div className="form-success-card">
                <div className="success-icon">✓</div>
                <h3>Message Sent!</h3>
                <p className="text-muted">Thank you for reaching out. We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <div className="form-card-box">
                <h2 className="mb-6">Send a Message</h2>
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row-2">
                    <div className="form-group">
                      <label htmlFor="c-name">Your Name</label>
                      <input id="c-name" type="text" className="form-control" placeholder="Rahul Sharma" required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="c-email">Email Address</label>
                      <input id="c-email" type="email" className="form-control" placeholder="you@example.com" required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="c-subject">Subject</label>
                    <input id="c-subject" type="text" className="form-control" placeholder="e.g. Download issue, Order query..." required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="c-message">Message</label>
                    <textarea id="c-message" className="form-control form-textarea" rows={5} placeholder="Describe your query in detail..." required />
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg w-full">
                    <Send size={17} /> Send Message
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
