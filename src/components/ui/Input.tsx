'use client';

import { forwardRef, InputHTMLAttributes, ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: ReactNode;
  suffix?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, icon, suffix, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-text-secondary mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-tertiary">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            className={`
              w-full px-4 py-3 rounded-xl
              bg-bg-tertiary border border-[var(--glass-border)]
              text-text-primary placeholder:text-text-tertiary
              focus:outline-none focus:border-accent focus:ring-2 focus:ring-[var(--accent-dim)]
              transition-all duration-150
              ${icon ? 'pl-11' : ''}
              ${suffix ? 'pr-11' : ''}
              ${error ? 'border-danger focus:border-danger focus:ring-[var(--danger-dim)]' : ''}
              ${className}
            `}
            {...props}
          />
          {suffix && (
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-tertiary">
              {suffix}
            </div>
          )}
        </div>
        {error && (
          <p className="mt-2 text-sm text-danger flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-danger" />
            {error}
          </p>
        )}
        {hint && !error && (
          <p className="mt-2 text-sm text-text-tertiary">{hint}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
