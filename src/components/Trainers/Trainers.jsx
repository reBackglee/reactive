import React from 'react';
import TrainersHeader from './TrainersHeader';
import TrainerCard from './TrainerCard';
import './Trainers.css';

const Trainers = () => {
  const trainersData = [
    {
      name: 'Gloria Smith',
      role: 'Yoga Trainer',
      image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400',
      social: {
        facebook: '#',
        twitter: '#',
        instagram: '#',
      },
    },
    {
      name: 'James Bond',
      role: 'Crossfit Trainer',
      image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400',
      social: {
        facebook: '#',
        twitter: '#',
        instagram: '#',
      },
    },
    {
      name: 'Jane Doe',
      role: 'Cardio Trainer',
      image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=400',
      social: {
        facebook: '#',
        twitter: '#',
        instagram: '#',
      },
    },
  ];

  return (
    <section id="trainers" className="trainers">
      <div className="trainers-container">
        <TrainersHeader />
        <div className="trainers-grid">
          {trainersData.map((trainer, index) => (
            <TrainerCard key={index} {...trainer} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;
