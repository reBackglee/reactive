import React from 'react';

const ReviewText = ({ text }) => {
  return (
    <p className="review-text">
      <i className="fas fa-quote-left quote-icon"></i>
      {text}
    </p>
  );
};

export default ReviewText;
