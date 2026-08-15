import { forwardRef } from 'react';
import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, className = '', id, ...props },
  ref
) {
  return (
    <label className="flex flex-col gap-1 text-sm" htmlFor={id}>
      {label && <span className="font-medium text-ink-muted">{label}</span>}
      <input
        ref={ref}
        id={id}
        className={`rounded-lg border border-border bg-surface px-3 py-2 text-ink outline-none focus:border-accent ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-critical">{error}</span>}
    </label>
  );
});

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, error, className = '', id, ...props },
  ref
) {
  return (
    <label className="flex flex-col gap-1 text-sm" htmlFor={id}>
      {label && <span className="font-medium text-ink-muted">{label}</span>}
      <textarea
        ref={ref}
        id={id}
        className={`rounded-lg border border-border bg-surface px-3 py-2 text-ink outline-none focus:border-accent ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-critical">{error}</span>}
    </label>
  );
});
