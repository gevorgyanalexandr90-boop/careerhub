import { X } from 'lucide-react';
import TextLink from '@/components/ui/TextLink.jsx';
import { listActiveFilters } from './listFilters.js';

/** Removable chips for every filter in use. */
export default function ActiveFilters({ filters, onChange, onClear }) {
  const items = listActiveFilters(filters);
  if (items.length === 0) return null;
  return (
    <div className="mb-5 flex flex-wrap items-center gap-2">
      <ul className="contents" aria-label="Filters in use">
        {items.map((item) => (
          <li key={item.key} className="max-w-full animate-pop-in">
            <button
              type="button"
              onClick={() => onChange(item.change)}
              aria-label={`Remove filter ${item.label}`}
              className="inline-flex h-9 max-w-full items-center gap-1.5 rounded-full bg-electric-50 pr-2.5 pl-3.5 text-[0.9375rem] font-semibold text-electric-700 transition-colors hover:bg-electric-100 pointer-coarse:h-11"
            >
              <span className="truncate">{item.label}</span>
              <X className="size-4 shrink-0" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      <TextLink onClick={onClear} className="ml-1 text-[0.9375rem]">
        Clear filters
      </TextLink>
    </div>
  );
}
