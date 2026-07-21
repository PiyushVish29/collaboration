import { forwardRef, InputHTMLAttributes } from 'react';
import { clsx } from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <label className="block text-sm font-medium text-slate-700">
        {label && <span className="mb-2 block">{label}</span>}
        <input
          ref={ref}
          className={clsx(
            'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100',
            error ? 'border-red-300 focus:border-red-500 focus:ring-red-100' : '',
            className,
          )}
          {...props}
        />
        {error ? <p className="mt-1 text-xs text-red-600">{error}</p> : null}
      </label>
    );
  },
);

Input.displayName = 'Input';
