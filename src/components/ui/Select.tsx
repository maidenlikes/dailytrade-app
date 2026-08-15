import { forwardRef } from 'react';
import type { SelectHTMLAttributes } from 'react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, error, className = '', id, children, ...props },
  ref
) {
  return (
    <label className="flex flex-col gap-1 text-sm" htmlFor={id}>
      {label && <span className="font-medium text-ink-muted">{label}</span>}
      <select
        ref={ref}
        id={id}
        className={`rounded-lg border border-border bg-surface px-3 py-2 text-ink outline-none focus:border-accent ${className}`}
        {...props}
      >
        {children}
      </select>
      {error && <span className="text-xs text-critical">{error}</span>}
    </label>
  );
});
