import React from 'react';

interface MetricProps {
  title: string;
  value: number;
  unit?: string;
  trend?: 'up' | 'down';
}

const Metric: React.FC<MetricProps> = ({ title, value, unit, trend }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="text-sm font-medium text-gray-500">
        {title}
      </h3>
      <div className="mt-2 flex items-baseline">
        <p className="text-2xl font-semibold text-gray-900">
          {value}
          {unit && <span className="text-sm text-gray-500"> {unit}</span>}
        </p>
        {trend && (
          <span className={`ml-2 text-sm ${trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
            {trend === 'up' ? '▲' : '▼'}
          </span>
        )}
      </div>
    </div>
  );
};

export default Metric;