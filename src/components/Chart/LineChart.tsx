import React from 'react';
import {
  LineChart as RechartsLineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

interface LineChartProps {
  data: Array<{ [key: string]: number | string }>;
  xKey: string;
  lineKey: string;
}

const LineChart: React.FC<LineChartProps> = ({ data, xKey, lineKey }) => {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <RechartsLineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
        <Line type="monotone" dataKey={lineKey} stroke="#8884d8" />
        <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
        <XAxis dataKey={xKey} />
        <YAxis />
        <Tooltip />
      </RechartsLineChart>
    </ResponsiveContainer>
  );
};

export default LineChart;