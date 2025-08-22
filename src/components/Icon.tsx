import React from 'react';

interface IconProps {
  name: string;
  size?: number;
}

const Icon: React.FC<IconProps> = ({ name, size = 24 }) => {
  return (
    <svg width={size} height={size} role="img" aria-label={name}>
      <use xlinkHref={`#icon-${name}`} />
    </svg>
  );
};

export default Icon;