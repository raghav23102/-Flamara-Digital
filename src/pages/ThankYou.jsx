import { Link } from 'react-router-dom'
import { Download, PackageCheck, MessageSquare } from 'lucide-react'
import './ThankYou.css'

const ThankYou = () => {
  const orderId = `FD-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
  const date = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <div className="ty-page animate-fade-in">
      <div className="container ty-container">
        <div className="ty-icon-wrap">
          <PackageCheck size={56} className="ty-icon" />
        </div>
        <h1 className="ty-title">Thank You for Your Purchase!</h1>
        <p className="ty-sub text-muted">
          Your order has been successfully placed. Your digital download will be available immediately after payment confirmation.
        </p>

        <div className="ty-order-card">
          <div className="ty-order-detail">
            <span className="ty-label">Order ID</span>
            <span className="ty-value">{orderId}</span>
          </div>
          <div className="ty-order-detail">
            <span className="ty-label">Purchase Date</span>
            <span className="ty-value">{date}</span>
          </div>
          <div className="ty-order-detail">
            <span className="ty-label">Product</span>
            <span className="ty-value">Semiconductor Engineering (PDF)</span>
          </div>
          <div className="ty-order-detail">
            <span className="ty-label">Amount Paid</span>
            <span className="ty-value ty-price">€179.99</span>
          </div>
        </div>

        <div className="ty-actions">
          <a href="#" className="btn btn-primary btn-lg">
            <Download size={18} /> Download eBook
          </a>
          <Link to="/products" className="btn btn-outline btn-lg">
            Continue Shopping
          </Link>
          <Link to="/contact" className="btn btn-ghost-dark btn-lg">
            <MessageSquare size={18} /> Contact Support
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ThankYou
