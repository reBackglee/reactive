import React from 'react';
import ContactItem from './ContactItem';

const ContactInfo = () => {
  const contactItems = [
    {
      icon: 'fas fa-phone-alt',
      title: 'Mobile Number',
      value: '+135 773 321 4442',
    },
    {
      icon: 'fas fa-envelope',
      title: 'Email Address',
      value: 'demo@demo.com',
    },
  ];

  return (
    <div className="contact-info">
      {contactItems.map((item, index) => (
        <ContactItem key={index} {...item} />
      ))}
    </div>
  );
};

export default ContactInfo;
