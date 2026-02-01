import React from 'react';

const FooterSocial = () => {
  const socialLinks = [
    { icon: 'fab fa-facebook-f', href: '#', label: 'Facebook' },
    { icon: 'fab fa-twitter', href: '#', label: 'Twitter' },
    { icon: 'fab fa-instagram', href: '#', label: 'Instagram' },
    { icon: 'fab fa-youtube', href: '#', label: 'YouTube' },
  ];

  return (
    <div className="footer-social">
      <h4>Follow Us</h4>
      <div className="social-icons">
        {socialLinks.map((social, index) => (
          <a key={index} href={social.href} aria-label={social.label}>
            <i className={social.icon}></i>
          </a>
        ))}
      </div>
    </div>
  );
};

export default FooterSocial;
