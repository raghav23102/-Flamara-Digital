import { Link } from 'react-router-dom'
import { Lock, CreditCard, Smartphone, Building } from 'lucide-react'
import coverImage from '../assets/images/product-cover.png'
import './Checkout.css'

const Checkout = () => {
  return (
    <div className="checkout-page animate-fade-in py-8">
      <div className="container">
        <h1 className="mb-8">Secure Checkout</h1>
        
        <div className="checkout-grid">
          <div className="checkout-form-section">
            <div className="form-card bg-surface">
              <h2 className="mb-4 text-xl">Customer Details</h2>
              <form onSubmit={(e) => e.preventDefault()}>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" className="form-control" placeholder="you@example.com" required />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">First Name</label>
                    <input type="text" id="firstName" className="form-control" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">Last Name</label>
                    <input type="text" id="lastName" className="form-control" required />
                  </div>
                </div>
                
                <h2 className="mt-8 mb-4 text-xl">Payment Options</h2>
                <div className="payment-methods">
                  <label className="payment-method-card active">
                    <input type="radio" name="payment" defaultChecked />
                    <CreditCard size={24} />
                    <span>Credit / Debit Card</span>
                  </label>
                  <label className="payment-method-card">
                    <input type="radio" name="payment" />
                    <Smartphone size={24} />
                    <span>UPI</span>
                  </label>
                  <label className="payment-method-card">
                    <input type="radio" name="payment" />
                    <Building size={24} />
                    <span>Net Banking</span>
                  </label>
                </div>

                <div className="card-details mt-4">
                  <div className="form-group">
                    <label htmlFor="cardNumber">Card Number</label>
                    <input type="text" id="cardNumber" className="form-control" placeholder="0000 0000 0000 0000" />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="expiry">Expiry Date</label>
                      <input type="text" id="expiry" className="form-control" placeholder="MM/YY" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="cvc">CVC</label>
                      <input type="text" id="cvc" className="form-control" placeholder="123" />
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>

          <div className="checkout-summary-section">
            <div className="summary-card bg-surface">
              <h2 className="mb-4 text-xl">Order Summary</h2>
              
              <div className="summary-item flex">
                <img src={coverImage} alt="Semiconductor Engineering" className="summary-img" />
                <div className="summary-details">
                  <h4 className="text-base">Semiconductor Engineering</h4>
                  <p className="text-muted text-sm">From Fundamentals to Fabrication (PDF)</p>
                  <p className="price text-primary mt-2">€179.99 <span className="original-price text-muted">€199.99</span></p>
                </div>
              </div>

              <div className="summary-totals mt-6">
                <div className="flex justify-between mb-2">
                  <span className="text-muted">Subtotal</span>
                  <span>€199.99</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-success">Discount</span>
                  <span className="text-success">- €20.00</span>
                </div>
                <div className="flex justify-between mt-4 pt-4 border-t">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-lg text-primary">€179.99</span>
                </div>
              </div>

              <Link to="/thank-you" className="btn btn-primary w-full mt-6 flex justify-center hover-lift">
                Complete Purchase
              </Link>
              
              <div className="security-badge flex items-center justify-center gap-2 mt-4 text-muted text-sm">
                <Lock size={16} />
                <span>256-bit SSL Encryption. Secure Checkout.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
