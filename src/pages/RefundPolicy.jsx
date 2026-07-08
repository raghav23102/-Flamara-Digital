import './StaticPage.css'

const RefundPolicy = () => (
  <div className="static-page animate-fade-in">
    <div className="static-hero">
      <div className="container">
        <p className="section-tag">Legal</p>
        <h1 className="static-hero-title">Refund Policy</h1>
        <p className="static-hero-sub">Last updated: July 2025</p>
      </div>
    </div>
    <div className="container static-content">
      <div className="legal-doc">

        <div className="legal-callout">
          <p><strong>Our Commitment:</strong> We stand behind the quality of our products. If you are not satisfied, we offer a clear and fair refund process.</p>
        </div>

        <div className="legal-section">
          <h2>1. Digital Product Nature</h2>
          <p>All products sold by Flamara Digital are digital products (downloadable PDF files). Because of the instant-access nature of digital goods, we have a specific refund policy outlined below.</p>
        </div>

        <div className="legal-section">
          <h2>2. Eligibility for a Refund</h2>
          <p>You are eligible for a full refund within <strong>7 days</strong> of your purchase date if:</p>
          <ul>
            <li>The product file is corrupted, damaged, or unreadable</li>
            <li>You were charged more than once for the same order</li>
            <li>The product description substantially misrepresents the content delivered</li>
            <li>You have not downloaded the file (download access not yet initiated)</li>
          </ul>
        </div>

        <div className="legal-section">
          <h2>3. Non-Refundable Situations</h2>
          <p>Refunds will <strong>not</strong> be issued in the following cases:</p>
          <ul>
            <li>You have successfully downloaded the product and changed your mind</li>
            <li>You purchased the wrong product (please review product details before purchasing)</li>
            <li>Your request is submitted more than 7 days after the purchase date</li>
            <li>Dissatisfaction based on personal preference rather than a product fault</li>
          </ul>
        </div>

        <div className="legal-section">
          <h2>4. How to Request a Refund</h2>
          <p>To request a refund, please email us at <strong>support@flamaradigital.online</strong> with the subject line: "Refund Request – [Your Order ID]".</p>
          <p>Include in your email:</p>
          <ul>
            <li>Your full name and email address used for the purchase</li>
            <li>Your Order ID</li>
            <li>The reason for your refund request</li>
          </ul>
          <p>We will review your request and respond within <strong>3 business days</strong>.</p>
        </div>

        <div className="legal-section">
          <h2>5. Refund Processing</h2>
          <p>Approved refunds are processed within 5–7 business days back to your original payment method. Processing times may vary depending on your bank or payment provider.</p>
        </div>

        <div className="legal-section">
          <h2>6. Contact</h2>
          <p>Questions? Reach us at: <strong>support@flamaradigital.online</strong></p>
        </div>

      </div>
    </div>
  </div>
)

export default RefundPolicy
