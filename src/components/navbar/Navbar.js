import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X, Play, Star } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/movies', label: 'Movies' },
    { path: '/tv-shows', label: 'TV Shows' },
    { path: '/shorts', label: 'Shorts' },
    { path: '/my-list', label: 'My List' }
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <Play className="logo-icon" />
          <span className="logo-text">MOVIFLEX</span>
        </Link>
        
        <div className={`navbar-menu ${mobileMenuOpen ? 'open' : ''}`}>
          {navLinks.map(({ path, label }) => (
            <Link 
              key={path}
              to={path} 
              onClick={() => setMobileMenuOpen(false)} 
              className={`navbar-link ${location.pathname === path ? 'active' : ''}`}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="navbar-actions">
          <div className={`search-container ${searchOpen ? 'open' : ''}`}>
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search movies, shows..."
              className="search-input"
            />
          </div>

          <button 
            className="search-toggle"
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <Search size={20} />
          </button>

          <div className="profile-section">
            <Star className="premium-icon" />
            <div className="profile-avatar">M</div>
          </div>

          <button 
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
