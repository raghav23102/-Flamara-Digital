import { Link } from 'react-router-dom'
import { Star, Users, Search, Filter } from 'lucide-react'
import { products } from '../data/products'
import './Products.css'

const StarRating = ({ rating }) => (
  <div className="star-row">
    {[1, 2, 3, 4, 5].map((s) => (
      <Star key={s} size={13} fill={s <= Math.round(rating) ? '#FBBF24' : 'none'} stroke={s <= Math.round(rating) ? '#FBBF24' : '#D1D5DB'} />
    ))}
    <span className="rating-text">{rating}</span>
  </div>
)

const Products = () => {
  return (
    <div className="products-page animate-fade-in">
      {/* Page Header */}
      <div className="page-hero">
        <div className="container">
          <p className="section-tag">Our Catalog</p>
          <h1 className="page-title">All Products</h1>
          <p className="page-sub">Curated, expert-crafted digital learning resources for engineers and technology professionals.</p>
        </div>
      </div>

      <div className="container products-layout">
        {/* Filters Sidebar */}
        <aside className="filters-sidebar">
          <div className="filter-card">
            <h3 className="filter-title"><Filter size={16} /> Filters</h3>

            <div className="filter-group">
              <label className="filter-label">Category</label>
              <div className="filter-options">
                {['All', 'eBook', 'Video Course', 'Template', 'Study Guide'].map((c) => (
                  <label key={c} className="filter-option">
                    <input type="radio" name="category" defaultChecked={c === 'All'} />
                    <span>{c}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <label className="filter-label">Level</label>
              <div className="filter-options">
                {['All Levels', 'Beginner', 'Intermediate', 'Advanced'].map((l) => (
                  <label key={l} className="filter-option">
                    <input type="radio" name="level" defaultChecked={l === 'All Levels'} />
                    <span>{l}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <label className="filter-label">Price Range</label>
              <div className="filter-options">
                {['All Prices', 'Under €50', '€50 – €150', 'Above €150'].map((p) => (
                  <label key={p} className="filter-option">
                    <input type="radio" name="price" defaultChecked={p === 'All Prices'} />
                    <span>{p}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="products-main">
          <div className="products-toolbar">
            <p className="results-count text-muted">{products.length} product{products.length !== 1 ? 's' : ''} found</p>
            <div className="search-bar">
              <Search size={16} className="search-icon" />
              <input type="text" placeholder="Search products..." className="search-input" />
            </div>
          </div>

          <div className="products-catalog-grid">
            {products.map((product) => (
              <div key={product.id} className="product-catalog-card hover-lift">
                {product.badge && <span className="product-badge">{product.badge}</span>}
                <div className="catalog-img-wrap">
                  <img src={product.image} alt={product.title} className="catalog-img" />
                </div>
                <div className="catalog-body">
                  <span className="product-category-tag">{product.category}</span>
                  <h2 className="catalog-title">{product.shortTitle}</h2>
                  <StarRating rating={product.rating} />
                  <p className="catalog-desc text-muted">{product.description.slice(0, 120)}…</p>
                  <div className="catalog-meta">
                    <span><Users size={13} /> {product.students} enrolled</span>
                    <span>🌐 {product.language}</span>
                    <span>📄 {product.format}</span>
                  </div>
                  <div className="catalog-footer">
                    <div>
                      <span className="product-price">€{product.price}</span>
                      <span className="product-original-price">€{product.originalPrice}</span>
                    </div>
                    <div className="catalog-actions">
                      <Link to={`/product/${product.id}`} className="btn btn-outline btn-sm">View Details</Link>
                      <Link to="/checkout" className="btn btn-primary btn-sm">Buy Now</Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Products
