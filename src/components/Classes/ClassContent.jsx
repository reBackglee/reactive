import React from 'react';
import ClassInfo from './ClassInfo';
import ClassSchedule from './ClassSchedule';
import ClassImage from './ClassImage';

const ClassContent = ({ data }) => {
  return (
    <div className="class-content">
      <div className="class-details">
        <ClassInfo title={data.title} description={data.description} />
        <ClassSchedule schedule={data.schedule} />
      </div>
      <ClassImage image={data.image} title={data.title} />
    </div>
  );
};

export default ClassContent;
