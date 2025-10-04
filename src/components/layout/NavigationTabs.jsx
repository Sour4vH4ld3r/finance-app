import React from 'react';
import Card from '../ui/Card';

const NavigationTabs = ({ activeTab, setActiveTab, tabs }) => {
  return (
    <Card padding="p-0" className="mb-6">
      <div className="flex border-b">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-4 px-6 font-semibold transition ${
              activeTab === tab.id
                ? 'bg-indigo-600 text-white'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </Card>
  );
};

export default NavigationTabs;
