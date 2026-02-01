import React from 'react';

const ClassInfo = ({ title, description }) => {
  return (
    <div className="class-info">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default ClassInfo;
