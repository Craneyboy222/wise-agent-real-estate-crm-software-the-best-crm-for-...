import React from 'react';

interface StatsProps {
  label: string;
  value: number | string;
  percentage?: number;
}

const Stats: React.FC<StatsProps> = ({ label, value, percentage }) => {
  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <dt className="text-sm font-medium text-gray-500 truncate">
          {label}
        </dt>
        <dd className="mt-1 text-3xl font-semibold text-gray-900">
          {value}
          {percentage !== undefined && (
            <span className="text-sm ml-2 text-gray-500">
              ({percentage}%)
            </span>
          )}
        </dd>
      </div>
    </div>
  );
};

export default Stats;