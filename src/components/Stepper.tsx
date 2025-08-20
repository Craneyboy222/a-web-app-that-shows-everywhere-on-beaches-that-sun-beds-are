import React from 'react';
import classNames from 'classnames';

interface Step {
  label: string;
  isActive: boolean;
  isComplete: boolean;
}

interface StepperProps {
  steps: Step[];
}

const Stepper: React.FC<StepperProps> = ({ steps }) => {
  return (
    <div className="flex items-center">
      {steps.map((step, index) => (
        <div key={index} className="flex-1">
          <div className={classNames('flex items-center', {
            'text-indigo-600': step.isActive || step.isComplete,
            'text-gray-500': !step.isActive && !step.isComplete
          })}>
            <div className="flex items-center justify-center w-8 h-8 border-2 rounded-full">
              {step.isComplete ? (
                <CheckIcon className="w-6 h-6 text-white" />
              ) : (
                <span className="text-center font-medium">{index + 1}</span>
              )}
            </div>
            <span className="ml-2 text-sm font-medium">{step.label}</span>
          </div>
          {index < steps.length - 1 && (
            <div className="flex-1 h-1 bg-gray-300"></div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Stepper;