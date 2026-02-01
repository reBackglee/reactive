import React from 'react';

const BMIChart = () => {
  const categories = [
    { label: 'Underweight', range: '< 18.5', color: '#3b82f6' },
    { label: 'Normal', range: '18.5 - 24.9', color: '#22c55e' },
    { label: 'Overweight', range: '25 - 29.9', color: '#f97316' },
    { label: 'Obese', range: '≥ 30', color: '#ef4444' },
  ];

  return (
    <div className="bmi-chart">
      <h4>BMI Categories</h4>
      <div className="chart-bars">
        {categories.map((cat, index) => (
          <div key={index} className="chart-bar">
            <div className="bar-fill" style={{ backgroundColor: cat.color }}></div>
            <div className="bar-info">
              <span className="bar-label">{cat.label}</span>
              <span className="bar-range">{cat.range}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BMIChart;
