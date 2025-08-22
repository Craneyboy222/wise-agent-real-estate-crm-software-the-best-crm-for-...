import React from 'react';
import { BellIcon } from '@heroicons/react/solid';

interface NotificationProps {
  count: number;
}

const Notification: React.FC<NotificationProps> = ({ count }) => {
  return (
    <div className="relative">
      <BellIcon className="w-6 h-6" />
      {count > 0 && (
        <span className="absolute top-0 right-0 inline-block w-4 h-4 bg-red-600 rounded-full text-xs text-white leading-tight text-center">
          {count}
        </span>
      )}
    </div>
  );
};

export default Notification;