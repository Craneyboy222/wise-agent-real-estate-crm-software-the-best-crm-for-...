import React from 'react';
import classNames from 'classnames';

interface Step {
  id: string;
  name: string;
  status: 'complete' | 'current' | 'upcoming';
}

interface StepperProps {
  steps: Step[];
}

const Stepper: React.FC<StepperProps> = ({ steps }) => {
  return (
    <nav aria-label="Progress">
      <ol className="flex items-center">
        {steps.map((step, stepIdx) => (
          <li key={step.id} className={classNames(stepIdx !== steps.length - 1 ? 'pr-8 sm:pr-20' : '', 'relative')}>            
            <div className="flex items-center">
              <span
                className={classNames(
                  step.status === 'complete' ? 'bg-indigo-600' : 'bg-gray-200',
                  'h-10 w-10 rounded-full flex items-center justify-center'
                )}
              >
                <span className="text-white font-semibold">{stepIdx + 1}</span>
              </span>
              <span className="ml-4 text-sm font-medium text-gray-900">{step.name}</span>
            </div>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Stepper;