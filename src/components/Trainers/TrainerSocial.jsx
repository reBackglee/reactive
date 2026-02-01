import React from 'react';

const TrainerSocial = ({ social }) => {
  return (
    <div className="trainer-social">
      <a href={social.facebook} aria-label="Facebook">
        <i className="fab fa-facebook-f"></i>
      </a>
      <a href={social.twitter} aria-label="Twitter">
        <i className="fab fa-twitter"></i>
      </a>
      <a href={social.instagram} aria-label="Instagram">
        <i className="fab fa-instagram"></i>
      </a>
    </div>
  );
};

export default TrainerSocial;
