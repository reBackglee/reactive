import React from 'react';

const FormTextarea = ({ name, value, onChange, placeholder }) => {
  return (
    <div className="form-group">
      <i className="fas fa-comment"></i>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows="4"
        required
      ></textarea>
    </div>
  );
};

export default FormTextarea;
