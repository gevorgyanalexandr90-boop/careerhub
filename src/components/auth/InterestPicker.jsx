import { Check } from 'lucide-react';
import WindowScene from '@/components/illustration/WindowScene.jsx';
import { CATEGORIES } from '@/data/categories.js';
import { cn } from '@/lib/cn.js';

/** Pick fields by switching on the lights in their rooms. */
export default function InterestPicker({ value, onChange, className }) {
  const toggle = (id) => onChange(value.includes(id) ? value.filter((item) => item !== id) : [...value, id]);
  return (
    <ul className={cn('grid grid-cols-3 gap-2.5 rounded-2xl bg-navy-900 p-3.5 sm:gap-3.5 sm:p-5', className)}>
      {CATEGORIES.map((category, index) => {
        const on = value.includes(category.id);
        return (
          <li key={category.id}>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => toggle(category.id)}
              className="group block w-full rounded-lg text-center outline-offset-4 focus-visible:outline-white"
            >
              <span className={cn('relative block rounded-lg transition-shadow duration-200', on ? 'shadow-[0_0_0_3px_var(--color-electric-400)]' : 'group-hover:shadow-[0_0_0_2px_var(--color-navy-400)]')}>
                <WindowScene category={category.id} variant={index} lit={on} />
                {on && (
                  <span className="absolute -top-1.5 -right-1.5 grid size-6 animate-pop-in place-items-center rounded-full bg-electric-600 text-white ring-2 ring-navy-900">
                    <Check className="size-3.5" strokeWidth={3.2} aria-hidden="true" />
                  </span>
                )}
              </span>
              <span className={cn('mt-1.5 block truncate text-sm font-semibold', on ? 'text-white' : 'text-navy-200')}>{category.name}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
