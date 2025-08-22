import React, { InputHTMLAttributes } from 'react';

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, name, ...props }) => (
  <div className="flex items-center mb-4">
    <input
      type="checkbox"
      id={name}
      name={name}
      className="h-4 w-4 text-blue-600 border-gray-300 rounded"
      {...props}
    />
    <label htmlFor={name} className="ml-2 block text-sm text-gray-900">
      {label}
    </label>
  </div>
);

export default Checkbox;
