import React from 'react';

const FormInput = ({ type, name, value, onChange, placeholder, icon }) => {
  return (
    <div className="form-group">
      <i className={icon}></i>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required
      />
    </div>
  );
};

export default FormInput;
