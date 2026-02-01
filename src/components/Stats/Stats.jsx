import React from 'react';
import StatCard from './StatCard';
import './Stats.css';

const Stats = () => {
  const statsData = [
    { number: 325, label: 'Course', icon: '📚' },
    { number: 405, label: 'Work Out', icon: '🏋️' },
    { number: 305, label: 'Working Hour', icon: '⏱️' },
    { number: 705, label: 'Happy Client', icon: '😊' },
  ];

  return (
    <section className="stats">
      <div className="stats-container">
        {statsData.map((stat, index) => (
          <StatCard key={index} {...stat} delay={index * 0.1} />
        ))}
      </div>
    </section>
  );
};

export default Stats;
