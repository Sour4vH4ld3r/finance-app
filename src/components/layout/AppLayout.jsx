import React from 'react';

const AppLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto p-4 pb-20 md:pb-4">
        {children}
      </div>
    </div>
  );
};

export default AppLayout;
