import { Link } from 'react-router';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn.js';

/**
 * `items` is a list of { label, to? }. The last one is the current page, which
 * phones leave out when the trail is long, since the title follows right below.
 */
export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.9375rem] text-mist-600">
        {items.map((item, index) => (
          <li key={item.label} className={cn('flex min-w-0 items-center gap-1.5', index > 1 && !item.to && 'max-sm:hidden')}>
            {index > 0 && <ChevronRight className="size-4 shrink-0 text-mist-400" aria-hidden="true" />}
            {item.to ? (
              <Link to={item.to} className="rounded-sm py-1 hover:text-navy-900 hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="truncate py-1 text-navy-900">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
