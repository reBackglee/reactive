import React, { useState } from 'react';
import BMIHeader from './BMIHeader';
import BMIForm from './BMIForm';
import BMIResult from './BMIResult';
import BMIChart from './BMIChart';
import './BMICalculator.css';

const BMICalculator = () => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState('');

  const calculateBMI = (e) => {
    e.preventDefault();
    if (height && weight) {
      const heightInMeters = parseFloat(height) / 100;
      const weightInKg = parseFloat(weight);
      const bmiValue = (weightInKg / (heightInMeters * heightInMeters)).toFixed(1);
      setBmi(bmiValue);

      if (bmiValue < 18.5) {
        setStatus('Underweight');
      } else if (bmiValue < 25) {
        setStatus('Normal');
      } else if (bmiValue < 30) {
        setStatus('Overweight');
      } else {
        setStatus('Obese');
      }
    }
  };

  return (
    <section className="bmi-calculator">
      <div className="bmi-container">
        <div className="bmi-left">
          <BMIHeader />
          <BMIForm
            height={height}
            setHeight={setHeight}
            weight={weight}
            setWeight={setWeight}
            onCalculate={calculateBMI}
          />
        </div>
        <div className="bmi-right">
          <BMIResult bmi={bmi} status={status} />
          <BMIChart />
        </div>
      </div>
    </section>
  );
};

export default BMICalculator;
