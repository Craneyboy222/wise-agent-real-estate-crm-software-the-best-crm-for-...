import React, { InputHTMLAttributes } from 'react';

interface RadioProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
}

const Radio: React.FC<RadioProps> = ({ label, name, ...props }) => (
  <div className="flex items-center mb-4">
    <input
      type="radio"
      id={name}
      name={name}
      className="h-4 w-4 text-blue-600 border-gray-300"
      {...props}
    />
    <label htmlFor={name} className="ml-2 block text-sm text-gray-900">
      {label}
    </label>
  </div>
);

export default Radio;
