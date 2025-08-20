import React from 'react';

interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
}

const Radio: React.FC<RadioProps> = ({ label, id, ...props }) => (
  <div className="flex items-center mb-4">
    <input type="radio" {...props} id={id} className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300" />
    <label htmlFor={id} className="ml-2 text-sm text-gray-700">{label}</label>
  </div>
);

export default Radio;