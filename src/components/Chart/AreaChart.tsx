import React from 'react';
import { Line } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';
import 'chart.js/auto';
import 'tailwindcss/tailwind.css';

type AreaChartProps = {
  data: ChartData<'line'>;
  options?: ChartOptions<'line'>;
};

const AreaChart: React.FC<AreaChartProps> = ({ data, options }) => {
  const areaOptions: ChartOptions<'line'> = {
    ...options,
    plugins: {
      ...options?.plugins,
      tooltip: {
        callbacks: {
          label: function(context) {
            return `${context.dataset.label}: ${context.raw}`;
          }
        }
      }
    },
    elements: {
      line: {
        fill: true,
      }
    }
  };

  return (
    <div className="w-full md:w-1/2 p-4">
      <Line data={data} options={areaOptions} aria-label="Area chart" role="img" />
    </div>
  );
};

export default AreaChart;
