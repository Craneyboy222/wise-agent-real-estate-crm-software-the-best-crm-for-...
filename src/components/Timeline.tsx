import React from 'react';
import { format } from 'date-fns';

interface TimelineItem {
  date: Date;
  title: string;
  description: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <div className="timeline">
      <ul className="divide-y divide-gray-200">
        {items.map((item, index) => (
          <li key={index} className="py-4">
            <div className="flex space-x-3">
              <div>
                <span className="block text-sm font-medium text-gray-900">
                  {format(item.date, 'MMMM dd, yyyy')}
                </span>
                <p className="mt-1 text-sm text-gray-600">
                  {item.title}
                </p>
                <p className="text-sm text-gray-500">
                  {item.description}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Timeline;