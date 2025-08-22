import React from 'react';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
}

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal' }) => {
  const orientationClass = orientation === 'horizontal' ? 'w-full h-px' : 'h-full w-px';
  return <div className={`${orientationClass} bg-gray-300`} role="separator"></div>;
};

export default Divider;