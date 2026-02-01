import React from 'react';
import ReviewsHeader from './ReviewsHeader';
import ReviewCard from './ReviewCard';
import './Reviews.css';

const Reviews = () => {
  const reviewsData = [
    {
      name: 'Diet Expert',
      role: 'CFO',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto, laboriosam? Vero facilis non, alias cumque corrupti.',
    },
    {
      name: 'Cardio Trainer',
      role: 'CEO',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto, laboriosam? Vero facilis non, alias cumque corrupti.',
    },
  ];

  return (
    <section id="review" className="reviews">
      <div className="reviews-container">
        <ReviewsHeader />
        <div className="reviews-grid">
          {reviewsData.map((review, index) => (
            <ReviewCard key={index} {...review} delay={index * 0.15} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
