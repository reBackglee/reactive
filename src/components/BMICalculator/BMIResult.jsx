import React from 'react';

const BMIResult = ({ bmi, status }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'Underweight':
        return '#3b82f6';
      case 'Normal':
        return '#22c55e';
      case 'Overweight':
        return '#f97316';
      case 'Obese':
        return '#ef4444';
      default:
        return '#94a3b8';
    }
  };

  return (
    <div className="bmi-result">
      <h3>Your BMI</h3>
      {bmi ? (
        <div className="result-display">
          <span className="bmi-value" style={{ color: getStatusColor() }}>
            {bmi}
          </span>
          <span className="bmi-status" style={{ color: getStatusColor() }}>
            {status}
          </span>
        </div>
      ) : (
        <p className="no-result">Enter your height and weight to calculate</p>
      )}
    </div>
  );
};

export default BMIResult;
