import './StaticPage.css'

const About = () => (
  <div className="static-page animate-fade-in">
    {/* Hero */}
    <div className="static-hero">
      <div className="container">
        <p className="section-tag">Who We Are</p>
        <h1 className="static-hero-title">About Flamara Digital</h1>
        <p className="static-hero-sub">A premium digital publishing brand built to make expert-level knowledge accessible to everyone.</p>
      </div>
    </div>

    <div className="container static-content">
      {/* Mission */}
      <section className="about-mission">
        <div className="mission-text">
          <h2>Our Mission</h2>
          <p>At Flamara Digital, our mission is simple: democratize access to high-quality engineering and technology education. We believe every student, engineer, and professional deserves access to the same calibre of learning resources that world-class universities provide — at a price that makes sense.</p>
          <p>We create structured, precise, and professionally designed eBooks and digital learning resources that cut through the noise and focus on what truly matters: deep understanding and real-world applicability.</p>
        </div>
        <div className="mission-stats-col">
          <div className="about-stat-card">
            <span className="about-stat-val">4,200+</span>
            <span className="about-stat-label">Learners Worldwide</span>
          </div>
          <div className="about-stat-card">
            <span className="about-stat-val">4.9★</span>
            <span className="about-stat-label">Average Rating</span>
          </div>
          <div className="about-stat-card">
            <span className="about-stat-val">100%</span>
            <span className="about-stat-label">Digital Delivery</span>
          </div>
          <div className="about-stat-card">
            <span className="about-stat-val">∞</span>
            <span className="about-stat-label">Lifetime Access</span>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="about-values">
        <h2 className="text-center mb-8">What We Stand For</h2>
        <div className="values-grid">
          {[
            { title: 'Quality First', desc: 'Every product is researched, structured, and reviewed for technical accuracy before publication.' },
            { title: 'Clarity in Complexity', desc: 'We break down complex engineering concepts into clear, practical, and digestible content.' },
            { title: 'Always Accessible', desc: 'Instant download. Mobile-friendly. No subscriptions. Your purchase, forever.' },
            { title: 'Continuous Improvement', desc: 'All products receive free lifetime updates as technology evolves.' },
          ].map((v) => (
            <div key={v.title} className="value-card">
              <h3>{v.title}</h3>
              <p className="text-muted">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  </div>
)

export default About
