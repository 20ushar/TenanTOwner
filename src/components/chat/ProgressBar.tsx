import React from 'react';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
  const percentage = Math.round((currentStep / totalSteps) * 100);
  
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wide">Step {currentStep} of {totalSteps}</span>
        <span className={`text-[11px] font-semibold transition-colors duration-500 ${percentage === 100 ? 'text-accent-600' : 'text-primary-600'}`}>
          {percentage}%
        </span>
      </div>
      <div className="w-full bg-neutral-200/50 rounded-full h-1.5 overflow-hidden">
        <div 
          className={`h-full rounded-full transition-all duration-500 ease-out ${percentage === 100 ? 'bg-accent-500' : 'bg-primary-500'}`} 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}
