import React from 'react';

export const Input = ({ className = '', ...props }) => {
  return (
    <input 
      className={`w-full px-4 py-3 rounded-lg border border-outline-variant focus:outline-none focus:ring-2 focus:ring-primary bg-white text-on-surface text-body-md placeholder:text-outline transition-shadow ${className}`} 
      {...props}
    />
  );
};
