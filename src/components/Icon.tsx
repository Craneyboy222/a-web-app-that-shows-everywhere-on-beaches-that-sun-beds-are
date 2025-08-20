import React from 'react';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
}

const Icon: React.FC<IconProps> = ({ name, size = 24, color = 'black' }) => {
  // Assuming you have a separate icon library or SVG import
  return (
    <svg
      width={size}
      height={size}
      fill={color}
      role="img"
      aria-label={`${name} icon`}
    >
      {/* production-ready for actual icon paths */}
      <use href={`#${name}`} />
    </svg>
  );
};

export default Icon;