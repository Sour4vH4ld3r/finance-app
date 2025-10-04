import React from 'react';
import { Home, Plus, History } from 'lucide-react';

const BottomNavigation = ({ activeTab, setActiveTab, tabs }) => {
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
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = getIcon(tab.id);
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex flex-col items-center justify-center py-3 px-2 transition-all duration-200 ${
                isActive
                  ? 'text-indigo-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className={`relative ${isActive ? 'transform scale-110' : ''}`}>
                <Icon 
                  className={`w-6 h-6 mb-1 transition-all ${
                    isActive ? 'stroke-[2.5]' : 'stroke-2'
                  }`}
                />
                {isActive && (
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-indigo-600 rounded-full" />
                )}
              </div>
              <span className={`text-xs font-medium ${
                isActive ? 'font-semibold' : ''
              }`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNavigation;
