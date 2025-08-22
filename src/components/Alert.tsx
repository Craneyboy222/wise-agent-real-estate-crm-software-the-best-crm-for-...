import React from 'react';
import { ExclamationIcon, CheckCircleIcon } from '@heroicons/react/solid';
import classNames from 'classnames';

interface AlertProps {
  message: string;
  type: 'success' | 'error' | 'warning';
  onClose: () => void;
}

const Alert: React.FC<AlertProps> = ({ message, type, onClose }) => {
  const icon = type === 'success' ? <CheckCircleIcon className="w-5 h-5" /> : <ExclamationIcon className="w-5 h-5" />;
  const alertClasses = classNames(
    'flex items-center p-4 border rounded-md shadow-md',
    {
      'bg-green-100 border-green-500': type === 'success',
      'bg-red-100 border-red-500': type === 'error',
      'bg-yellow-100 border-yellow-500': type === 'warning'
    }
  );

  return (
    <div role="alert" aria-live="assertive" className={alertClasses}>
      {icon}
      <span className="ml-3 text-sm font-medium">{message}</span>
      <button onClick={onClose} className="ml-auto p-1 text-black focus:outline-none">
        <span className="sr-only">Close</span>
        <ExclamationIcon className="w-5 h-5" />
      </button>
    </div>
  );
};

export default Alert;