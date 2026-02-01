import React from 'react';

const FooterCopyright = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <div className="footer-bottom">
      <p>&copy; {currentYear} POWERFULL Gym. All Rights Reserved.</p>
    </div>
  );
};

export default FooterCopyright;
