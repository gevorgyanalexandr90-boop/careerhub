import Button from '@/components/ui/Button.jsx';
import EmptyState from '@/components/ui/EmptyState.jsx';
import TextLink from '@/components/ui/TextLink.jsx';
import { JOBS } from '@/data/jobs/index.js';
import { correctQuery, filterJobs } from '@/lib/search.js';
import { listActiveFilters } from './listFilters.js';

/** Offers the way back to results: a corrected word, or the one filter to drop. */
export default function NoResults({ filters, onChange, onClear }) {
  const words = filters.q.trim();
  const inUse = listActiveFilters(filters);
  const onlyWords = Boolean(words) && inUse.length === 1;
  const corrected = words ? correctQuery(JOBS, words) : null;
  const ideas = onlyWords
    ? []
    : inUse
        .map((item) => ({ ...item, count: filterJobs(JOBS, { ...filters, ...item.change }).length }))
        .filter((item) => item.count > 0)
        .sort((a, b) => b.count - a.count)
        .slice(0, 3);

  return (
    <EmptyState
      scene={filters.category[0] ?? 'people'}
      variant={2}
      title={onlyWords ? `No jobs match “${words}”` : 'No jobs match all of these filters'}
      actions={
        <Button variant={ideas.length || corrected ? 'outline' : 'primary'} onClick={onClear}>
          {onlyWords ? `See all ${JOBS.length} jobs` : 'Clear filters'}
        </Button>
      }
    >
      {corrected && (
        <p>
          Did you mean <TextLink onClick={() => onChange({ q: corrected })}>{corrected}</TextLink>?
        </p>
      )}
      {ideas.length > 0 && (
        <>
          <p className={corrected && 'mt-2'}>Removing one of them brings jobs back:</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-2">
            {ideas.map((item) => (
              <li key={item.key} className="max-w-full">
                <button
                  type="button"
                  onClick={() => onChange(item.change)}
                  className="inline-flex h-11 max-w-full items-center gap-2 rounded-full border border-mist-300 bg-white px-4 text-[0.9375rem] font-semibold text-navy-900 transition-colors hover:border-electric-500 hover:text-electric-600"
                >
                  <span className="truncate">Remove {item.label}</span>
                  <span className="shrink-0 font-normal text-mist-600">
                    {item.count} {item.count === 1 ? 'job' : 'jobs'}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      {!corrected && ideas.length === 0 && <p>Try the name of a field or a skill, such as nursing, Figma or logistics.</p>}
    </EmptyState>
  );
}
