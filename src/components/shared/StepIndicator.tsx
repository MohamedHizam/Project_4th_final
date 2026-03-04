import React from 'react';
import { CheckIcon } from 'lucide-react';
interface StepIndicatorProps {
  currentStep: 1 | 2 | 3 | 4 | 5;
}
const steps = [
{
  number: 1,
  label: 'Academic'
},
{
  number: 2,
  label: 'Technical'
},
{
  number: 3,
  label: 'Projects'
},
{
  number: 4,
  label: 'Career'
},
{
  number: 5,
  label: 'Soft Skills'
}];

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = step.number < currentStep;
          const isActive = step.number === currentStep;
          return (
            <div
              key={step.number}
              className="flex items-center flex-1 last:flex-none">

              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${isCompleted ? 'bg-green-500 text-white' : isActive ? 'bg-blue-500 text-white' : 'bg-white border-2 border-gray-300 text-gray-400'}`}>

                  {isCompleted ?
                  <CheckIcon className="w-5 h-5" /> :

                  step.number
                  }
                </div>
                <span
                  className={`mt-2 text-xs font-medium ${isCompleted ? 'text-green-600' : isActive ? 'text-blue-500' : 'text-gray-400'}`}>

                  {step.label}
                </span>
              </div>

              {index < steps.length - 1 &&
              <div
                className={`flex-1 h-0.5 mx-2 ${step.number < currentStep ? 'bg-green-500' : 'bg-gray-200'}`} />

              }
            </div>);

        })}
      </div>
    </div>);

}