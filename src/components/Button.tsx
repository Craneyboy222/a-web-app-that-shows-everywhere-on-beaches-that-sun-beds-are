import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, ...props }) => {
  const baseStyle = 'px-4 py-2 font-semibold rounded shadow-md focus:outline-none focus:ring-2 focus:ring-opacity-75';
  const variantStyle = variant === 'primary' ? 'bg-blue-500 text-white hover:bg-blue-700 focus:ring-blue-400' : 'bg-gray-500 text-white hover:bg-gray-700 focus:ring-gray-400';

  return (
    <button className={`${baseStyle} ${variantStyle}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
