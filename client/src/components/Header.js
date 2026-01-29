import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <button className="menu-button">
 
      </button>
    
      <div className="logo">
        <img src="/logo.jpg" alt="Buenos Aires Daily" className="logo-image" />
      </div>
      
      <div className="header-actions">
        <button className="subscribe-button" >Live</button>
      </div>
    </header>
  );
}

export default Header;
