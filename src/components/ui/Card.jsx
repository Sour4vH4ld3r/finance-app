import React from 'react';

const Card = ({ children, className = '', padding = 'p-6' }) => {
  return (
    <div className={`bg-white rounded-lg shadow-lg ${padding} ${className}`}>
      {children}
    </div>
  );
};

export default Card;
