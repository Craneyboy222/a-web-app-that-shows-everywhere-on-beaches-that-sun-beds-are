import React from 'react';

interface MetricProps {
  label: string;
  value: number | string;
  change?: number;
}

const Metric: React.FC<MetricProps> = ({ label, value, change }) => {
  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <div className="text-sm font-medium text-gray-500">{label}</div>
      <div className="mt-1 flex items-baseline">
        <span className="text-3xl font-semibold text-gray-900">{value}</span>
        {change !== undefined && (
          <span className={`ml-2 text-sm ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {change > 0 ? '+' : ''}{change}%
          </span>
        )}
      </div>
    </div>
  );
};

export default Metric;