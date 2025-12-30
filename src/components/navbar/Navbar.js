import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const profileMenuRef = useRef(null);
  const categoriesRef = useRef(null);

  const toggleMobileMenu = () => setMobileMenuOpen(v => !v);
  const toggleCategories = () => setCategoriesOpen(v => !v);
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchOpen(false);
      setMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleClickOutsideCategories = (event) => {
      if (categoriesRef.current && !categoriesRef.current.contains(event.target)) {
        setCategoriesOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutsideCategories);
    return () => document.removeEventListener('mousedown', handleClickOutsideCategories);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setProfileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-text">MOVIFLEX</span>
        </Link>
        
        <button className="mobile-toggle" onClick={toggleMobileMenu} aria-label="Toggle menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d={mobileMenuOpen ? "M18.3 5.71 12 12l6.3 6.29-1.41 1.41L9.17 12l7.72-7.72z" : "M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z"} />
          </svg>
        </button>

        <div className={`navbar-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className={`navbar-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
          <div className="navbar-link dropdown" ref={categoriesRef}>
            <button className={`drop-btn ${categoriesOpen ? 'open' : ''}`} onClick={toggleCategories} aria-haspopup="menu">Categories ▾</button>
            {categoriesOpen && (
              <div className="categories-dropdown">
                <Link to="/movies" onClick={() => setMobileMenuOpen(false)}>Movies</Link>
                <Link to="/tv-shows" onClick={() => setMobileMenuOpen(false)}>TV Shows</Link>
                <Link to="/shorts" onClick={() => setMobileMenuOpen(false)}>Shorts</Link>
                <Link to="/my-list" onClick={() => setMobileMenuOpen(false)}>My List</Link>
              </div>
            )}
          </div>
          <Link to="/movies" onClick={() => setMobileMenuOpen(false)} className={`navbar-link ${location.pathname === '/movies' ? 'active' : ''}`}>Movies</Link>
          <Link to="/tv-shows" onClick={() => setMobileMenuOpen(false)} className={`navbar-link ${location.pathname === '/tv-shows' ? 'active' : ''}`}>TV Shows</Link>
          <Link to="/shorts" onClick={() => setMobileMenuOpen(false)} className={`navbar-link ${location.pathname === '/shorts' ? 'active' : ''}`}>Shorts</Link>
          <Link to="/my-list" onClick={() => setMobileMenuOpen(false)} className={`navbar-link ${location.pathname === '/my-list' ? 'active' : ''}`}>My List</Link>
          <Link to="/watch-history" onClick={() => setMobileMenuOpen(false)} className={`navbar-link ${location.pathname === '/watch-history' ? 'active' : ''}`}>History</Link>
        </div> 

        <div className="navbar-actions">
          <form className={`search-form ${searchOpen ? 'open' : ''}`} onSubmit={handleSearchSubmit}>
            <input
              className="search-input"
              placeholder="Search movies, shows or shorts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="search-submit" aria-label="Search">Search</button>
          </form>

          <Link to="/subscription" className="subscription-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            Premium
          </Link>

          <button className="search-btn" onClick={() => { setSearchOpen(s => !s); if (mobileMenuOpen) setMobileMenuOpen(false); }} aria-label="Toggle search">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
          </button>

          <div className="profile-menu" ref={profileMenuRef}>
            <div 
              className="profile-avatar" 
              onClick={() => setProfileMenuOpen(!profileMenuOpen)}
            >
              M
            </div>
            {profileMenuOpen && (
              <div className="profile-dropdown">
                <Link to="/profile" onClick={() => setProfileMenuOpen(false)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                  Profile
                </Link>
                <Link to="/subscription" onClick={() => setProfileMenuOpen(false)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  Subscription
                </Link>
                <Link to="/watch-history" onClick={() => setProfileMenuOpen(false)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/>
                  </svg>
                  Watch History
                </Link>
                <div className="dropdown-divider"></div>
                <button onClick={() => setProfileMenuOpen(false)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.59L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
                  </svg>
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

