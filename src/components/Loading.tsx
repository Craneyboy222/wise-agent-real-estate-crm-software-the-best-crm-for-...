import React from 'react';
import { CircularProgress } from '@material-ui/core';

const Loading: React.FC = () => (
  <div className="flex justify-center items-center h-full">
    <CircularProgress aria-label="Loading" />
  </div>
);

export default Loading;
