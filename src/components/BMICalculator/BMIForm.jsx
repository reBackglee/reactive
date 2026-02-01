import React from 'react';
import BMIInput from './BMIInput';

const BMIForm = ({ height, setHeight, weight, setWeight, onCalculate }) => {
  return (
    <form className="bmi-form" onSubmit={onCalculate}>
      <div className="bmi-inputs">
        <BMIInput
          label="Height"
          value={height}
          onChange={setHeight}
          placeholder="Your Height"
          unit="cm"
        />
        <BMIInput
          label="Weight"
          value={weight}
          onChange={setWeight}
          placeholder="Your Weight"
          unit="kg"
        />
      </div>
      <button type="submit" className="calculate-btn">
        Calculate BMI
      </button>
    </form>
  );
};

export default BMIForm;
