import React from 'react';
import { Home, Plus, History } from 'lucide-react';
import Card from '../ui/Card';

const NavigationTabs = ({ activeTab, setActiveTab, tabs }) => {
  const getIcon = (tabId) => {
    switch(tabId) {
      case 'dashboard':
        return Home;
      case 'add':
        return Plus;
      case 'history':
        return History;
      default:
        return Home;
    }
  };

  return (
    <Card padding="p-0" className="mb-6 hidden md:block">
      <div className="flex border-b">
        {tabs.map((tab) => {
          const Icon = getIcon(tab.id);
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-4 px-6 font-semibold transition flex items-center justify-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-5 h-5" />
              {tab.label}
            </button>
          );
        })}
      </div>
    </Card>
  );
};

export default NavigationTabs;
