import React from 'react';

const MobileMenu = ({ isOpen, onClose }) => {
  const links = [
    { href: '#home', label: 'Home' },
    { href: '#classes', label: 'Classes' },
    { href: '#trainers', label: 'Trainer' },
    { href: '#review', label: 'Review' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
      <ul>
        {links.map((link, index) => (
          <li key={index}>
            <a href={link.href} onClick={onClose}>{link.label}</a>
          </li>
        ))}
        <li>
          <a href="#contact" className="mobile-join-btn" onClick={onClose}>JOIN US</a>
        </li>
      </ul>
    </div>
  );
};

export default MobileMenu;
