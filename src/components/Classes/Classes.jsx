import React, { useState } from 'react';
import SectionHeader from './SectionHeader';
import ClassTabs from './ClassTabs';
import ClassContent from './ClassContent';
import './Classes.css';

const Classes = () => {
  const [activeTab, setActiveTab] = useState('yoga');

  const classesData = {
    yoga: {
      title: 'Why are your Yoga?',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur possimus voluptatum impedit, odit dignissimos minimum praesent, exercitationem in officiis autem maiores ab nostrum laboriosam.',
      schedule: [
        { day: 'Saturday-Sunday', time: '8:00am - 10:00am' },
        { day: 'Monday-Tuesday', time: '10:00am - 12:00pm' },
        { day: 'Wednesday-Friday', time: '3:00pm - 6:00pm' },
      ],
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600',
    },
    group: {
      title: 'Why Choose Group Training?',
      description: 'Group training offers motivation, accountability, and fun. Work out with like-minded individuals and push your limits together in our state-of-the-art facilities.',
      schedule: [
        { day: 'Monday-Wednesday', time: '6:00am - 8:00am' },
        { day: 'Thursday-Friday', time: '5:00pm - 7:00pm' },
        { day: 'Saturday', time: '9:00am - 11:00am' },
      ],
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600',
    },
    solo: {
      title: 'Personal Training Benefits',
      description: 'Get personalized attention and customized workout plans. Our certified trainers will help you achieve your fitness goals faster with one-on-one sessions.',
      schedule: [
        { day: 'Daily', time: '6:00am - 9:00pm' },
        { day: 'Weekend', time: '8:00am - 6:00pm' },
        { day: 'Holidays', time: 'By Appointment' },
      ],
      image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=600',
    },
    stretching: {
      title: 'Importance of Stretching',
      description: 'Improve flexibility, reduce muscle tension, and prevent injuries. Our stretching classes are designed for all fitness levels and complement any workout routine.',
      schedule: [
        { day: 'Monday-Friday', time: '7:00am - 8:00am' },
        { day: 'Tuesday-Thursday', time: '6:00pm - 7:00pm' },
        { day: 'Sunday', time: '10:00am - 11:00am' },
      ],
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600',
    },
  };

  return (
    <section id="classes" className="classes">
      <div className="classes-container">
        <SectionHeader 
          title="OUR CLASSES" 
          subtitle="Lorem ipsum is not simply random text. It has roots in a piece of classical at Hampden-Sydney College."
        />
        <ClassTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        <ClassContent data={classesData[activeTab]} />
      </div>
    </section>
  );
};

export default Classes;
