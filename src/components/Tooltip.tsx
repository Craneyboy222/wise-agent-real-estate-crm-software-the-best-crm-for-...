import React from 'react';

type TooltipProps = {
  text: string;
  children: React.ReactNode;
};

const Tooltip: React.FC<TooltipProps> = ({ text, children }) => {
  return (
    <div className="relative group">
      {children}
      <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-32 p-2 bg-gray-800 text-white text-sm rounded opacity-0 group-hover:opacity-100">
        {text}
      </div>
    </div>
  );
};

export default Tooltip;
