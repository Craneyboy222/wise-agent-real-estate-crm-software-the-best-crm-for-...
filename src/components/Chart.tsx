import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

interface ChartProps {
  data: any;
  options?: any;
  className?: string;
}

const Chart: React.FC<ChartProps> = ({ data, options, className = '' }) => {
  return (
    <div className={`chart-container ${className}`} role="img" aria-label="data chart">
      <Pie data={data} options={options} />
    </div>
  );
};

export default Chart;
