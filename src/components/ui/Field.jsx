import { useId, useState } from 'react';
import { CircleAlert, Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/cn.js';

const CONTROL =
  'w-full rounded-[0.625rem] border bg-white text-base text-navy-900 transition-[border-color,box-shadow] duration-150 outline-none focus:border-electric-500 focus:ring-4 focus:ring-electric-500/12';

export function FieldShell({ id, label, hint, error, optional, children, className }) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between gap-3 text-[0.9375rem] font-semibold text-navy-900">
          {label}
          {optional && <span className="text-sm font-normal text-mist-500">Optional</span>}
        </label>
      )}
      {children}
      {error ? (
        <p id={`${id}-note`} className="mt-1.5 flex items-start gap-1.5 text-sm text-bad-600">
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-note`} className="mt-1.5 text-sm text-mist-600">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

export function TextField({ label, hint, error, optional, icon: Icon, className, id: givenId, type = 'text', ...props }) {
  const autoId = useId();
  const id = givenId ?? autoId;
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';

  return (
    <FieldShell id={id} label={label} hint={hint} error={error} optional={optional} className={className}>
      <div className="relative">
        {Icon && <Icon className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-mist-500" aria-hidden="true" />}
        <input
          id={id}
          type={isPassword && visible ? 'text' : type}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? `${id}-note` : undefined}
          className={cn(CONTROL, 'h-12 px-3.5', Icon && 'pl-10.5', isPassword && 'pr-12', error ? 'border-bad-600' : 'border-mist-300 hover:border-mist-400')}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((value) => !value)}
            aria-label={visible ? 'Hide password' : 'Show password'}
            aria-pressed={visible}
            className="absolute top-0 right-0 grid size-12 place-items-center rounded-[0.625rem] text-mist-500 hover:text-navy-900"
          >
            {visible ? <EyeOff className="size-4.5" /> : <Eye className="size-4.5" />}
          </button>
        )}
      </div>
    </FieldShell>
  );
}

export function TextArea({ label, hint, error, optional, className, id: givenId, rows = 5, ...props }) {
  const autoId = useId();
  const id = givenId ?? autoId;
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} optional={optional} className={className}>
      <textarea
        id={id}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? `${id}-note` : undefined}
        className={cn(CONTROL, 'block resize-y px-3.5 py-3 leading-relaxed', error ? 'border-bad-600' : 'border-mist-300 hover:border-mist-400')}
        {...props}
      />
    </FieldShell>
  );
}
