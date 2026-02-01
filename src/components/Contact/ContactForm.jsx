import React from 'react';
import FormInput from './FormInput';
import FormTextarea from './FormTextarea';
import SubmitButton from './SubmitButton';

const ContactForm = ({ formData, onChange, onSubmit }) => {
  return (
    <div className="contact-form-wrapper">
      <h3>Make An Appointment</h3>
      <form className="contact-form" onSubmit={onSubmit}>
        <FormInput
          type="text"
          name="name"
          value={formData.name}
          onChange={onChange}
          placeholder="Your Name"
          icon="fas fa-user"
        />
        <FormInput
          type="email"
          name="email"
          value={formData.email}
          onChange={onChange}
          placeholder="Your Email"
          icon="fas fa-envelope"
        />
        <FormInput
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={onChange}
          placeholder="Your Phone"
          icon="fas fa-phone"
        />
        <FormTextarea
          name="message"
          value={formData.message}
          onChange={onChange}
          placeholder="Your Message"
        />
        <SubmitButton />
      </form>
    </div>
  );
};

export default ContactForm;
