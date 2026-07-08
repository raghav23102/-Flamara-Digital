import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import './StaticPage.css'

const faqs = [
  {
    q: 'How do I download my product after purchase?',
    a: 'After your payment is confirmed, you will receive an email with a download link. You can also access your download directly from the Thank You page immediately after checkout.',
  },
  {
    q: 'What format are the products in?',
    a: 'All our products are delivered in high-quality PDF format. PDFs are compatible with all major devices including desktops, laptops, tablets, and smartphones.',
  },
  {
    q: 'Can I access my purchase on multiple devices?',
    a: 'Yes. Since you receive a downloadable PDF file, you can save it on all your personal devices. Simply transfer the file or re-download it from your email link.',
  },
  {
    q: 'Is my payment information secure?',
    a: 'Absolutely. All payments are processed through secure, encrypted payment gateways using 256-bit SSL technology. We do not store your card details on our servers.',
  },
  {
    q: 'Do I get free updates if the product is revised?',
    a: 'Yes! All future updates to any product you purchase are included for free. You will receive a notification email when an updated version is available.',
  },
  {
    q: 'What is your refund policy?',
    a: 'We offer a 7-day refund window if the product file is faulty or if the content substantially misrepresents the description. Please review our full Refund Policy for details.',
  },
  {
    q: 'Can I share the eBook with a friend or colleague?',
    a: 'Each purchase grants a single-user personal licence. Sharing the file or download link with others is a violation of our Terms and Conditions and copyright law.',
  },
  {
    q: 'I did not receive my download email. What should I do?',
    a: 'Please check your spam/junk folder first. If it is still missing after 30 minutes, contact us at support@flamaradigital.online with your order ID and we will resolve it promptly.',
  },
]

const FAQItem = ({ faq }) => {
  const [open, setOpen] = useState(false)
  return (
    <div className={`faq-item ${open ? 'open' : ''}`}>
      <button className="faq-question" onClick={() => setOpen(!open)}>
        <span>{faq.q}</span>
        <ChevronDown size={18} className={`faq-chevron ${open ? 'rotated' : ''}`} />
      </button>
      {open && <p className="faq-answer">{faq.a}</p>}
    </div>
  )
}

const FAQ = () => (
  <div className="static-page animate-fade-in">
    <div className="static-hero">
      <div className="container">
        <p className="section-tag">Help Centre</p>
        <h1 className="static-hero-title">Frequently Asked Questions</h1>
        <p className="static-hero-sub">Quick answers to common questions about our products and services.</p>
      </div>
    </div>
    <div className="container static-content">
      <div className="faq-list">
        {faqs.map((f, i) => <FAQItem key={i} faq={f} />)}
      </div>
      <div className="faq-cta">
        <h3>Still have a question?</h3>
        <p className="text-muted">Our team is here to help. Reach out and we'll respond within 24 hours.</p>
        <a href="/contact" className="btn btn-primary">Contact Support</a>
      </div>
    </div>
  </div>
)

export default FAQ
