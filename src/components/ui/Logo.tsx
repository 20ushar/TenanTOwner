import React from 'react';

export function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <svg width="36" height="36" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-1.5">
        <path d="M16 4L5 25H27L16 4Z" stroke="var(--color-primary-500)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="text-[20px] sm:text-[22px] font-semibold leading-none tracking-tight">
        <span className="text-primary-600">Tenan</span>
        <span className="text-accent-500">T</span>
        <span className="text-primary-600">owner</span>
      </span>
    </div>
  );
}
