import React from 'react';

const ContactItem = ({ icon, title, value }) => {
  return (
    <div className="contact-item">
      <div className="contact-icon">
        <i className={icon}></i>
      </div>
      <div className="contact-details">
        <h4>{title}</h4>
        <p>{value}</p>
      </div>
    </div>
  );
};

export default ContactItem;
