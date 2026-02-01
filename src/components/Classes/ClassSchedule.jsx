import React from 'react';

const ClassSchedule = ({ schedule }) => {
  return (
    <div className="class-schedule">
      <h4>When comes Your Time.</h4>
      <ul>
        {schedule.map((item, index) => (
          <li key={index}>
            <span className="day">{item.day}:</span>
            <span className="time">{item.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ClassSchedule;
