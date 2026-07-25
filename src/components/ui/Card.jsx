import React from 'react';

export const Card = ({ className = '', children, ...props }) => {
  return (
    <div 
      className={`bg-white rounded-xl border border-surface-highest shadow-natural hover:shadow-lift transition-all duration-300 ${className}`} 
      {...props}
    >
      {children}
    </div>
  );
};
