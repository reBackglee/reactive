import React from 'react';

const ClassImage = ({ image, title }) => {
  return (
    <div className="class-image">
      <img src={image} alt={title} />
      <div className="image-overlay"></div>
    </div>
  );
};

export default ClassImage;
