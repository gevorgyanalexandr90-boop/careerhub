import { Check } from 'lucide-react';
import { cn } from '@/lib/cn.js';

/** A labelled checkbox. `count` shows how many results the option leads to. */
export default function Checkbox({ checked, onChange, children, count, className, ...props }) {
  const empty = count === 0 && !checked;
  return (
    <label
      className={cn(
        'group flex min-h-9 cursor-pointer items-center gap-3 py-1 text-[0.9375rem] pointer-coarse:min-h-11',
        empty ? 'text-mist-500' : 'text-mist-700 hover:text-navy-900',
        className,
      )}
    >
      <span className="relative grid size-5 shrink-0 place-items-center">
        <input
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          className="peer size-5 cursor-pointer appearance-none rounded-md border border-mist-400 bg-white transition-colors group-hover:border-electric-500 checked:border-electric-600 checked:bg-electric-600"
          {...props}
        />
        <Check
          className="pointer-events-none absolute size-3.5 scale-50 text-white opacity-0 transition-[opacity,scale] duration-150 peer-checked:scale-100 peer-checked:opacity-100"
          strokeWidth={3.2}
          aria-hidden="true"
        />
      </span>
      <span className="min-w-0 flex-1">{children}</span>
      {count !== undefined && <span className="text-sm text-mist-500">{count}</span>}
    </label>
  );
}
