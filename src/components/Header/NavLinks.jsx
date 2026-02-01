import React from 'react';

const NavLinks = () => {
  const links = [
    { href: '#home', label: 'Home' },
    { href: '#classes', label: 'Classes' },
    { href: '#trainers', label: 'Trainer' },
    { href: '#review', label: 'Review' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav className="nav-links">
      <ul>
        {links.map((link, index) => (
          <li key={index}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default NavLinks;
