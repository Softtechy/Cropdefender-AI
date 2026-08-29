import React, { useState } from 'react';

export default function Header({ currentPage, setCurrentPage }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (page, sectionId) => {
    setIsMenuOpen(false);
    if (currentPage !== page) {
      setCurrentPage(page);
      if (sectionId) {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header>
      <div className="logo" onClick={() => handleNavClick('home')}>
        CropDefender <i className="fas fa-globe-asia"></i> <span>AI</span>
      </div>

      <div 
        id="menu" 
        className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      ></div>

      <nav className={`navbar ${isMenuOpen ? 'nav-toggle' : ''}`}>
        <button 
          className={currentPage === 'home' ? 'active' : ''} 
          onClick={() => handleNavClick('home', 'home')}
        >
          Home
        </button>
        <button 
          onClick={() => handleNavClick('home', 'team')}
        >
          Team
        </button>
        <button 
          className={currentPage === 'predict_potato' ? 'active' : ''} 
          onClick={() => handleNavClick('predict_potato')}
        >
          Potato Health
        </button>
      </nav>
    </header>
  );
}
