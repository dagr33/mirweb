import React from 'react';
import './Navigation.css';

function Navigation() {
  const navItems = [
    'WORLD',
    'ARGENTINA',
    'POLITICS',
    'BUENOS AIRES',
    'OPINION',
    'SCIENCE',
    'HEALTH',
    'SPORTS',
    'ARTS',
    'BOOKS',
    'STYLE',
    'FOOD',
    'TRAVEL',
    'MAGAZINE'
  ];

  return (
    <nav className="navigation">
      <ul className="nav-list">
        {navItems.map((item, index) => (
          <li key={index} className="nav-item">
            <a href={`#${item.toLowerCase()}`}>{item}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
