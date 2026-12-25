import { cn } from '@/lib/cn.js';

export default function Switch({ checked, onChange, children, className }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn('group inline-flex min-h-11 items-center gap-3 rounded-lg text-left font-semibold text-navy-900', className)}
    >
      <span className={cn('relative h-7 w-12 shrink-0 rounded-full transition-colors duration-200', checked ? 'bg-electric-600' : 'bg-mist-400 group-hover:bg-mist-500')}>
        <span className={cn('absolute top-1 left-1 size-5 rounded-full bg-white shadow-[0_1px_3px_rgb(11_26_62/0.35)] transition-transform duration-200 ease-soft', checked && 'translate-x-5')} />
      </span>
      {children}
    </button>
  );
}
