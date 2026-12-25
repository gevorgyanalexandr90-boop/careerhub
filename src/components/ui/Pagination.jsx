import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn.js';

function pageList(page, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const near = [page - 1, page, page + 1].filter((n) => n > 1 && n < total);
  const list = [1, ...near, total];
  return list.flatMap((n, i) => (i > 0 && n - list[i - 1] > 1 ? [`gap-${n}`, n] : [n]));
}

const STEP =
  'grid size-11 place-items-center rounded-[0.625rem] text-navy-900 transition-colors hover:bg-mist-100 disabled:pointer-events-none disabled:text-mist-400';

export default function Pagination({ page, total, onChange }) {
  if (total <= 1) return null;
  return (
    <nav aria-label="Pages" className="flex items-center justify-center gap-1">
      <button type="button" className={STEP} disabled={page === 1} onClick={() => onChange(page - 1)} aria-label="Previous page">
        <ChevronLeft className="size-5" aria-hidden="true" />
      </button>
      {pageList(page, total).map((item) =>
        typeof item === 'string' ? (
          <span key={item} className="grid size-9 place-items-center text-mist-500" aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            aria-current={item === page ? 'page' : undefined}
            aria-label={`Page ${item}`}
            className={cn(
              'grid size-11 place-items-center rounded-[0.625rem] text-[0.9375rem] font-semibold transition-colors',
              item === page ? 'bg-navy-900 text-white' : 'text-navy-900 hover:bg-mist-100',
            )}
          >
            {item}
          </button>
        ),
      )}
      <button type="button" className={STEP} disabled={page === total} onClick={() => onChange(page + 1)} aria-label="Next page">
        <ChevronRight className="size-5" aria-hidden="true" />
      </button>
    </nav>
  );
}
