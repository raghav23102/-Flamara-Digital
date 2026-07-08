import { useParams, Link } from 'react-router-dom'
import { Star, Download, BookOpen, Monitor, Smartphone, Tablet, Check, ChevronRight } from 'lucide-react'
import { products } from '../data/products'
import './ProductDetails.css'

const StarRating = ({ rating, reviews }) => (
  <div className="star-row">
    {[1, 2, 3, 4, 5].map((s) => (
      <Star key={s} size={16} fill={s <= Math.round(rating) ? '#FBBF24' : 'none'} stroke={s <= Math.round(rating) ? '#FBBF24' : '#D1D5DB'} />
    ))}
    <span className="pd-rating-val">{rating}</span>
    {reviews && <span className="pd-reviews">({reviews} reviews)</span>}
  </div>
)

const ProductDetails = () => {
  const { id } = useParams()
  const product = products.find((p) => p.id === parseInt(id)) || products[0]

  return (
    <div className="pd-page animate-fade-in">
      {/* Breadcrumb */}
      <div className="pd-breadcrumb">
        <div className="container breadcrumb-inner">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to="/products">Products</Link>
          <ChevronRight size={14} />
          <span className="text-muted">{product.shortTitle}</span>
        </div>
      </div>

      <div className="container pd-grid">
        {/* LEFT: Image Gallery */}
        <div className="pd-gallery">
          <div className="pd-main-img-wrap">
            <img src={product.image} alt={product.title} className="pd-main-img" />
            <span className="pd-badge">{product.badge}</span>
          </div>
        </div>

        {/* RIGHT: Product Info */}
        <div className="pd-info">
          <span className="pd-category">{product.category}</span>
          <h1 className="pd-title">{product.title}</h1>
          <StarRating rating={product.rating} reviews={product.reviews} />

          <div className="pd-meta-row">
            <span className="pd-meta-item">🌐 {product.language}</span>
            <span className="pd-meta-item">👥 {product.students} students</span>
            <span className="pd-meta-item">📄 {product.format}</span>
          </div>

          <p className="pd-desc">{product.description}</p>

          {/* Price Box */}
          <div className="pd-price-box">
            <div className="pd-price-row">
              <span className="pd-price">€{product.price}</span>
              <span className="pd-original">€{product.originalPrice}</span>
              <span className="pd-discount">{Math.round((1 - product.price / product.originalPrice) * 100)}% off</span>
            </div>
            <p className="pd-offer-note text-muted">🎉 Limited-time offer. Download instantly after purchase.</p>
            <div className="pd-cta-row">
              <Link to="/checkout" className="btn btn-primary btn-lg pd-buy-btn">
                <Download size={18} /> Buy Now – €{product.price}
              </Link>
              <Link to="/checkout" className="btn btn-outline btn-lg">
                Add to Cart
              </Link>
            </div>
            <div className="pd-guarantee">
              <Check size={15} /> 30-day money-back guarantee &nbsp;|&nbsp; <Check size={15} /> Instant download &nbsp;|&nbsp; <Check size={15} /> Lifetime access
            </div>
          </div>

          {/* Compatibility */}
          <div className="pd-compat">
            <p className="pd-compat-label">Works on</p>
            <div className="pd-compat-icons">
              <div className="compat-icon"><Monitor size={20} /> Desktop</div>
              <div className="compat-icon"><Tablet size={20} /> Tablet</div>
              <div className="compat-icon"><Smartphone size={20} /> Mobile</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="container pd-tabs-section">
        <div className="pd-tabs-grid">
          {/* What You'll Learn */}
          <div className="pd-tab-card">
            <h2 className="pd-tab-title">What You'll Learn</h2>
            <div className="topics-grid">
              {product.topics.map((topic, i) => (
                <div key={i} className="topic-item">
                  <Check size={15} className="check-icon" />
                  <span>{topic}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Features */}
          <div className="pd-tab-card">
            <h2 className="pd-tab-title">Key Features</h2>
            <ul className="features-list">
              {product.features.map((f, i) => (
                <li key={i} className="feature-list-item">
                  <Check size={15} className="check-icon" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="pd-specs-box">
              <h3 className="pd-specs-title">Specifications</h3>
              <div className="specs-grid">
                {[
                  { label: 'Format', value: product.format },
                  { label: 'Language', value: product.language },
                  { label: 'Level', value: product.level },
                ].map((spec) => (
                  <div key={spec.label} className="spec-row">
                    <span className="spec-label">{spec.label}</span>
                    <span className="spec-value">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Long Description */}
        <div className="pd-tab-card mt-6">
          <h2 className="pd-tab-title">About This Product</h2>
          <p className="pd-long-desc">{product.longDescription}</p>
        </div>

        {/* Final CTA */}
        <div className="pd-final-cta">
          <h2>Ready to Master Semiconductor Engineering?</h2>
          <p className="text-muted">Join 4,200+ learners who have already leveled up their knowledge.</p>
          <Link to="/checkout" className="btn btn-primary btn-lg">
            <Download size={18} /> Get Instant Access – €{product.price}
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
