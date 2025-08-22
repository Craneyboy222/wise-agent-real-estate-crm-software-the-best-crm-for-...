import React from 'react';
import Stepper from './Stepper';

interface WizardProps {
  steps: { id: string; name: string; }[];
  currentStep: number;
  onNext: () => void;
  onPrevious: () => void;
}

const Wizard: React.FC<WizardProps> = ({ steps, currentStep, onNext, onPrevious }) => {
  const stepStatuses = steps.map((step, index) => {
    if (index < currentStep) return { ...step, status: 'complete' };
    if (index === currentStep) return { ...step, status: 'current' };
    return { ...step, status: 'upcoming' };
  });

  return (
    <div>
      <Stepper steps={stepStatuses} />
      <div className="mt-4">
        <button
          type="button"
          className="mr-2 bg-gray-300 text-gray-700 px-4 py-2 rounded"
          onClick={onPrevious}
          disabled={currentStep === 0}
        >
          Previous
        </button>
        <button
          type="button"
          className="bg-indigo-600 text-white px-4 py-2 rounded"
          onClick={onNext}
          disabled={currentStep === steps.length - 1}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Wizard;