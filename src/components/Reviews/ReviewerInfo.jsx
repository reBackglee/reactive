import React from 'react';

const ReviewerInfo = ({ name, role }) => {
  return (
    <div className="reviewer-info">
      <h5>{name}</h5>
      <span>{role}</span>
    </div>
  );
};

export default ReviewerInfo;
