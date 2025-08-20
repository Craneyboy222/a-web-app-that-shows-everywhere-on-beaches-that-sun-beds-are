import React, { useState } from 'react';
import Stepper from './Stepper';

interface WizardProps {
  steps: { label: string; content: React.ReactNode }[];
}

const Wizard: React.FC<WizardProps> = ({ steps }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  const handlePrev = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  return (
    <div>
      <Stepper
        steps={steps.map((step, index) => ({
          label: step.label,
          isActive: index === currentStep,
          isComplete: index < currentStep
        }))}
      />
      <div className="mt-4">{steps[currentStep].content}</div>
      <div className="mt-4 flex justify-between">
        <button
          onClick={handlePrev}
          disabled={currentStep === 0}
          className="bg-gray-300 p-2 rounded"
        >
          Previous
        </button>
        <button
          onClick={handleNext}
          disabled={currentStep === steps.length - 1}
          className="bg-blue-500 text-white p-2 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Wizard;