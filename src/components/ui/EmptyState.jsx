import React from 'react';

const EmptyState = ({ icon: Icon, title, message, action }) => {
  return (
    <div className="text-center py-12">
      {Icon && (
        <Icon className="w-16 h-16 mx-auto mb-4 text-gray-400 opacity-50" />
      )}
      <h3 className="text-lg font-semibold text-gray-700 mb-2">{title}</h3>
      <p className="text-gray-500 mb-6 max-w-md mx-auto">{message}</p>
      {action && <div>{action}</div>}
    </div>
  );
};

export default EmptyState;
