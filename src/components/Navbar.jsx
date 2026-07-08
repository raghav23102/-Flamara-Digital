import { Link } from 'react-router-dom'
import { Search, Heart, ShoppingCart, User, Moon, Sun } from 'lucide-react'
import './Navbar.css'

const Navbar = ({ isDarkMode, toggleDarkMode }) => {
  return (
    <nav className="navbar bg-surface animate-slide-in">
      <div className="container navbar-content">
        <Link to="/" className="navbar-logo">
          <img src="/Flamara Digital logo.png" alt="Flamara Digital Logo" className="logo-img" />
        </Link>
        
        <ul className="navbar-menu">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/products">Products</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>

        <div className="navbar-actions">
          <button className="action-btn hover-scale" aria-label="Search"><Search size={20} /></button>
          <button className="action-btn hover-scale" aria-label="Wishlist"><Heart size={20} /></button>
          <button className="action-btn hover-scale" aria-label="Cart"><ShoppingCart size={20} /></button>
          <button className="action-btn hover-scale" onClick={toggleDarkMode} aria-label="Toggle Dark Mode">
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
