import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, PointElement, LinearScale, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(LineElement, PointElement, LinearScale, Title, Tooltip, Legend);

interface AreaChartProps {
  data: any;
  options?: any;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, options }) => {
  const defaultOptions = {
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
      title: {
        display: true,
        text: 'Area Chart',
      },
    },
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        type: 'time',
        time: {
          unit: 'month',
        },
      },
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="w-full h-full" role="img" aria-label="Area chart displaying data">
      <Line data={data} options={{ ...defaultOptions, ...options }} />
    </div>
  );
};

export default AreaChart;
