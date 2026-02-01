import React from 'react';

const TrainerImage = ({ image, name }) => {
  return (
    <div className="trainer-image">
      <img src={image} alt={name} />
      <div className="image-overlay"></div>
    </div>
  );
};

export default TrainerImage;
