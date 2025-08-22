import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

interface PieChartProps {
  data: any;
  options?: any;
}

const PieChart: React.FC<PieChartProps> = ({ data, options }) => {
  return (
    <div className="w-full h-full" role="img" aria-label="Pie chart displaying data">
      <Pie data={data} options={options} />
    </div>
  );
};

export default PieChart;
