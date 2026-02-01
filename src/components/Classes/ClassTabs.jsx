import React from 'react';

const ClassTabs = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'yoga', label: 'Yoga' },
    { id: 'group', label: 'Group' },
    { id: 'solo', label: 'Solo' },
    { id: 'stretching', label: 'Stretching' },
  ];

  return (
    <div className="class-tabs">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => setActiveTab(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default ClassTabs;
