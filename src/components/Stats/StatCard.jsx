import React from 'react';
import StatNumber from './StatNumber';
import StatLabel from './StatLabel';
import StatIcon from './StatIcon';

const StatCard = ({ number, label, icon, delay }) => {
  return (
    <div className="stat-card" style={{ animationDelay: `${delay}s` }}>
      <StatIcon icon={icon} />
      <StatNumber number={number} />
      <StatLabel label={label} />
    </div>
  );
};

export default StatCard;
