import React from 'react';
import ReviewerImage from './ReviewerImage';
import ReviewerInfo from './ReviewerInfo';
import ReviewText from './ReviewText';

const ReviewCard = ({ name, role, image, text, delay }) => {
  return (
    <div className="review-card" style={{ animationDelay: `${delay}s` }}>
      <div className="review-header">
        <ReviewerImage image={image} name={name} />
        <ReviewerInfo name={name} role={role} />
      </div>
      <ReviewText text={text} />
      <div className="review-stars">
        {[...Array(5)].map((_, i) => (
          <i key={i} className="fas fa-star"></i>
        ))}
      </div>
    </div>
  );
};

export default ReviewCard;
