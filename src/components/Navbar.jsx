import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart, Menu as MenuIcon, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar-wrapper ${isScrolled ? 'scrolled' : ''}`}>
      <div className="app-container">
        <nav className="navbar">
          <div className="navbar-logo">
            <Link to="/">HUNGRYZ</Link>
          </div>

          <div className={`navbar-links flex-center ${mobileMenuOpen ? 'active' : ''}`}>
            <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
            <Link to="/menu" className={`nav-link ${location.pathname === '/menu' ? 'active' : ''}`}>Menu</Link>
            <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}>About Us</Link>
            <Link to="/contact" className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}>Contact</Link>
            
            {/* Mobile Actions */}
            <div className="navbar-actions mobile-only">
              <button className="icon-btn" aria-label="Search">
                <Search size={22} />
              </button>
              <button className="icon-btn cart-btn" aria-label="Cart">
                <ShoppingCart size={22} />
                <span className="cart-badge">2</span>
              </button>
              <button className="btn-outline sign-up-btn">Sign Up</button>
            </div>
          </div>

          <div className="navbar-actions desktop-only">
            <button className="icon-btn" aria-label="Search">
              <Search size={22} />
            </button>
            <button className="icon-btn cart-btn" aria-label="Cart">
              <ShoppingCart size={22} />
              <span className="cart-badge">2</span>
            </button>
            <button className="btn-outline sign-up-btn">Sign Up</button>
          </div>

          <div className="mobile-toggle desktop-only-hide">
            <button 
              className="icon-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
