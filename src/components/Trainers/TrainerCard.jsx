import React from 'react';
import TrainerImage from './TrainerImage';
import TrainerInfo from './TrainerInfo';
import TrainerSocial from './TrainerSocial';

const TrainerCard = ({ name, role, image, social, delay }) => {
  return (
    <div className="trainer-card" style={{ animationDelay: `${delay}s` }}>
      <TrainerImage image={image} name={name} />
      <div className="trainer-content">
        <TrainerInfo name={name} role={role} />
        <TrainerSocial social={social} />
      </div>
    </div>
  );
};

export default TrainerCard;
