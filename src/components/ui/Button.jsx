import React from 'react';

const variants = {
  primary: 'bg-primary text-primary-on hover:bg-primary-container active:scale-95 shadow-natural',
  secondary: 'bg-secondary text-secondary-on hover:bg-secondary-container active:scale-95 shadow-natural',
  ghost: 'bg-transparent border border-outline text-on-surface hover:bg-surface-high',
  outline: 'bg-white border border-outline-variant text-on-surface hover:border-primary',
};

export const Button = ({ variant = 'primary', className = '', children, ...props }) => {
  const baseClasses = 'rounded-lg px-6 py-3 text-label-md font-display transition-all duration-200 inline-flex items-center justify-center gap-2';
  
  return (
    <button className={`${baseClasses} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};
