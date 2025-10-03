import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // Load CSS from public folder
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/css/Header.css';
    document.head.appendChild(link);

    return () => {
      document.head.removeChild(link);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="logo">
            <div className="logo-icon">🎓</div>
            <span className="logo-text">Lapasan National High School</span>
          </Link>
          
          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li className="nav-item">
              <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/academics" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                Academics
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/activities" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                Activities
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/events" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                Events
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/contacts" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                Contact
              </Link>
            </li>
          </ul>
          
          <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
