import React from 'react';
import PropTypes from 'prop-types';

interface ProgressProps {
  color?: string;
  value: number;
  max: number;
}

const Progress: React.FC<ProgressProps> = ({ color = 'blue', value, max }) => {
  const percentage = (value / max) * 100;

  return (
    <div className="w-full bg-gray-200 rounded-full h-4">
      <div
        className={`h-4 rounded-full bg-${color}-600`}
        style={{ width: `${percentage}%` }}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label="Progress bar"
      />
    </div>
  );
};

Progress.propTypes = {
  color: PropTypes.string,
  value: PropTypes.number.isRequired,
  max: PropTypes.number.isRequired,
};

export default Progress;