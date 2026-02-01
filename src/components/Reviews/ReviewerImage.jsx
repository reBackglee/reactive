import React from 'react';

const ReviewerImage = ({ image, name }) => {
  return (
    <div className="reviewer-image">
      <img src={image} alt={name} />
    </div>
  );
};

export default ReviewerImage;
