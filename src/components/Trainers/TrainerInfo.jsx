import React from 'react';

const TrainerInfo = ({ name, role }) => {
  return (
    <div className="trainer-info">
      <h3>{name}</h3>
      <p>{role}</p>
    </div>
  );
};

export default TrainerInfo;
