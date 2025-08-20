import React from 'react';
import clsx from 'clsx';

interface BadgeProps {
  text: string;
  color?: 'primary' | 'secondary' | 'success' | 'danger';
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ text, color = 'primary', className }) => {
  const colorClasses = {
    primary: 'bg-blue-500 text-white',
    secondary: 'bg-gray-500 text-white',
    success: 'bg-green-500 text-white',
    danger: 'bg-red-500 text-white',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium',
        colorClasses[color],
        className
      )}
    >
      {text}
    </span>
  );
};

export default Badge;
