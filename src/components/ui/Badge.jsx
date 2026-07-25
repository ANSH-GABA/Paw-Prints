import React from 'react';

const variants = {
  tertiary: 'bg-tertiary-fixed/30 text-on-tertiary-fixed', // e.g. Pet category chips (Mustard tint)
  primary: 'bg-primary-fixed/40 text-on-primary-fixed',   // e.g. Service tag chips (Sage tint)
  outline: 'border border-outline-variant text-on-surface-variant bg-transparent',
  error: 'bg-error text-surface-white',                   // Emergency badge
};

export const Badge = ({ variant = 'primary', className = '', children, ...props }) => {
  return (
    <span 
      className={`text-label-md px-3 py-1 rounded-full inline-flex items-center gap-1.5 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};
