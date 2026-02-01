import React from 'react';
import FooterLogo from './FooterLogo';
import FooterLinks from './FooterLinks';
import FooterSocial from './FooterSocial';
import FooterCopyright from './FooterCopyright';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <FooterLogo />
          <FooterLinks
            title="Information"
            links={[
              { label: 'About Us', href: '#' },
              { label: 'Classes', href: '#classes' },
              { label: 'Blog', href: '#' },
              { label: 'Contact', href: '#contact' },
            ]}
          />
          <FooterLinks
            title="Helpful Links"
            links={[
              { label: 'Services', href: '#' },
              { label: 'Supports', href: '#' },
              { label: 'Terms & Condition', href: '#' },
              { label: 'Privacy Policy', href: '#' },
            ]}
          />
          <FooterSocial />
        </div>
        <FooterCopyright />
      </div>
    </footer>
  );
};

export default Footer;
