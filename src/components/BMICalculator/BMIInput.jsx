import React from 'react';

const BMIInput = ({ label, value, onChange, placeholder, unit }) => {
  return (
    <div className="bmi-input-group">
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required
      />
      <span className="unit">{unit}</span>
    </div>
  );
};

export default BMIInput;
