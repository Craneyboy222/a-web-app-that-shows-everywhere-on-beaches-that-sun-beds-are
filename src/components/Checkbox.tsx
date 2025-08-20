import React from 'react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, id, ...props }) => (
  <div className="flex items-center mb-4">
    <input type="checkbox" {...props} id={id} className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
    <label htmlFor={id} className="ml-2 text-sm text-gray-700">{label}</label>
  </div>
);

export default Checkbox;