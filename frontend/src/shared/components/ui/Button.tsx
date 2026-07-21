import { ReactNode } from 'react';
import { clsx } from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
}

export function Button({ children, className, variant = 'primary', ...props }: ButtonProps) {
  return (
    <button
      className={clsx(
        'rounded-lg px-4 py-2 text-sm font-medium transition',
        variant === 'primary' ? 'bg-slate-900 text-white hover:bg-slate-700' : 'bg-slate-100 text-slate-800 hover:bg-slate-200',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
