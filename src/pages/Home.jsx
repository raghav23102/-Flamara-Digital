import { Link } from 'react-router-dom'
import { Star, Download, ShieldCheck, Zap, BookOpen, ChevronRight, ArrowRight, Users, Award } from 'lucide-react'
import { products, testimonials } from '../data/products'
import './Home.css'

const StarRating = ({ rating }) => (
  <div className="star-row">
    {[1, 2, 3, 4, 5].map((s) => (
      <Star key={s} size={14} fill={s <= Math.round(rating) ? '#FBBF24' : 'none'} stroke={s <= Math.round(rating) ? '#FBBF24' : '#D1D5DB'} />
    ))}
    <span className="rating-text">{rating}</span>
  </div>
)

const Home = () => {
  return (
    <div className="home-page">

      {/* ─────────────── HERO BANNER — Global Learning ─────────────── */}
      <section className="hero">
        <div className="hero-bg-grid" aria-hidden="true" />
        <div className="hero-orb hero-orb--1" aria-hidden="true" />
        <div className="hero-orb hero-orb--2" aria-hidden="true" />

        <div className="container hero-inner">
          {/* Left: Text */}
          <div className="hero-left">
            <div className="hero-badge animate-fade-in">
              <span className="badge-dot" />
              Premium Digital Learning Platform
            </div>
            <h1 className="hero-headline animate-fade-in delay-100">
              Learning Without<br />
              <span className="hero-headline-accent">Borders.</span>
            </h1>
            <p className="hero-sub animate-fade-in delay-200">
              Premium digital books and professional learning resources for students, engineers, developers, and technology enthusiasts — delivered globally.
            </p>
            <div className="hero-cta-row animate-fade-in delay-300">
              <Link to="/products" className="btn btn-primary btn-lg">
                Shop Now <ArrowRight size={18} />
              </Link>
              <Link to="/products" className="btn btn-ghost btn-lg">
                Explore Collection
              </Link>
            </div>
            <div className="hero-stats animate-fade-in delay-400">
              <div className="stat-item">
                <span className="stat-value">4,200+</span>
                <span className="stat-label">Students</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <span className="stat-value">4.9★</span>
                <span className="stat-label">Avg Rating</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <span className="stat-value">Global</span>
                <span className="stat-label">Delivery</span>
              </div>
            </div>
          </div>

          {/* Right: Rotating Globe Visual */}
          <div className="hero-right animate-fade-in delay-200">
            <div className="globe-scene">
              {/* Outer ring */}
              <div className="globe-ring globe-ring--outer" />
              {/* Middle ring */}
              <div className="globe-ring globe-ring--mid" />
              {/* Core globe */}
              <div className="globe-core">
                <div className="globe-core-inner">
                  <div className="globe-logo-text">
                    <span className="globe-brand">Flamara</span>
                    <span className="globe-tagline">Digital</span>
                  </div>
                </div>
              </div>
              {/* Orbiting dots representing global learners */}
              <div className="orbit-dot orbit-dot--1" />
              <div className="orbit-dot orbit-dot--2" />
              <div className="orbit-dot orbit-dot--3" />
              <div className="orbit-dot orbit-dot--4" />
              {/* Country labels floating */}
              <div className="globe-label globe-label--1">🇮🇳 India</div>
              <div className="globe-label globe-label--2">🇺🇸 USA</div>
              <div className="globe-label globe-label--3">🇩🇪 Germany</div>
              <div className="globe-label globe-label--4">🇯🇵 Japan</div>
            </div>
          </div>
        </div>

        {/* Scrolling ticker */}
        <div className="hero-ticker" aria-hidden="true">
          <div className="ticker-track">
            {['Semiconductor Physics', 'VLSI Design', 'IC Fabrication', 'CMOS Technology', 'Photolithography', 'Wafer Processing', 'AI Chips', 'Engineering Excellence', 'Semiconductor Physics', 'VLSI Design', 'IC Fabrication', 'CMOS Technology', 'Photolithography', 'Wafer Processing', 'AI Chips', 'Engineering Excellence'].map((t, i) => (
              <span key={i} className="ticker-item">
                <span className="ticker-dot" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── TRUST BAR ─────────────── */}
      <section className="trust-bar">
        <div className="container trust-bar-inner">
          <div className="trust-item"><ShieldCheck size={22} className="trust-icon" /><span>Secure Checkout</span></div>
          <div className="trust-item"><Zap size={22} className="trust-icon" /><span>Instant Download</span></div>
          <div className="trust-item"><BookOpen size={22} className="trust-icon" /><span>Lifetime Access</span></div>
          <div className="trust-item"><Download size={22} className="trust-icon" /><span>PDF Format</span></div>
          <div className="trust-item"><Award size={22} className="trust-icon" /><span>Expert Content</span></div>
        </div>
      </section>

      {/* ─────────────── FEATURED PRODUCTS ─────────────── */}
      <section className="section products-section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-tag">Our Catalog</p>
              <h2 className="section-title">Featured Products</h2>
            </div>
            <Link to="/products" className="btn btn-outline">
              View All <ChevronRight size={16} />
            </Link>
          </div>

          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card hover-lift">
                {product.badge && <span className="product-badge">{product.badge}</span>}
                <div className="product-img-wrap">
                  <img src={product.image} alt={product.title} className="product-img" />
                </div>
                <div className="product-body">
                  <span className="product-category">{product.category}</span>
                  <h3 className="product-title">{product.shortTitle}</h3>
                  <StarRating rating={product.rating} />
                  <p className="product-meta">
                    <Users size={13} /> {product.students} enrolled &nbsp;|&nbsp; {product.format}
                  </p>
                  <div className="product-footer">
                    <div>
                      <span className="product-price">€{product.price.toFixed(2)}</span>
                      <span className="product-original">€{product.originalPrice.toFixed(2)}</span>
                    </div>
                    <div className="product-actions">
                      <Link to={`/product/${product.id}`} className="btn btn-outline btn-sm">Details</Link>
                      <Link to="/checkout" className="btn btn-primary btn-sm">Buy Now</Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── WHY FLAMARA ─────────────── */}
      <section className="section features-section">
        <div className="container">
          <div className="section-header centered">
            <p className="section-tag">Why Choose Us</p>
            <h2 className="section-title">Built for Serious Learners</h2>
            <p className="section-subtitle">Everything you need to master complex technology topics, in one place.</p>
          </div>
          <div className="features-grid">
            {[
              { icon: <Award size={28} />, title: 'Professional Content', desc: 'Written by domain experts with structured, industry-focused learning paths.' },
              { icon: <Zap size={28} />, title: 'Instant Digital Delivery', desc: 'Purchase and download your product immediately. No waiting.' },
              { icon: <BookOpen size={28} />, title: 'Lifetime Access', desc: 'Access your purchase forever, including all future updates.' },
              { icon: <ShieldCheck size={28} />, title: 'Secure Checkout', desc: 'Modern 256-bit SSL encrypted payment experience you can trust.' },
            ].map((f, i) => (
              <div key={i} className="feature-card hover-lift">
                <div className="feature-icon-wrap">{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc text-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── TESTIMONIALS ─────────────── */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-header centered">
            <p className="section-tag">Testimonials</p>
            <h2 className="section-title">Trusted by Learners Worldwide</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t) => (
              <div key={t.id} className="testimonial-card hover-lift">
                <StarRating rating={t.rating} />
                <p className="testimonial-text">"{t.review}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{t.avatar}</div>
                  <div>
                    <p className="author-name">{t.name}</p>
                    <p className="author-role text-muted">{t.role}</p>
                  </div>
                  {t.verified && <span className="verified-badge">✓ Verified</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── CTA BANNER ─────────────── */}
      <section className="cta-section">
        <div className="container cta-inner">
          <h2 className="cta-title">Ready to Level Up Your Knowledge?</h2>
          <p className="cta-sub text-muted">Join 4,200+ students already learning with Flamara Digital.</p>
          <Link to="/products" className="btn btn-primary btn-lg cta-btn">
            Start Learning Today <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  )
}

export default Home
