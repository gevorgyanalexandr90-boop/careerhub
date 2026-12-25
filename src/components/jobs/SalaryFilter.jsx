import { useState } from 'react';
import { formatMoney } from '@/lib/salary.js';
import { SALARY_MAX, SALARY_MIN, SALARY_STEP } from '@/lib/search.js';
import { cn } from '@/lib/cn.js';

const share = (value) => ((value - SALARY_MIN) / (SALARY_MAX - SALARY_MIN)) * 100;
const label = (value) => (value >= SALARY_MAX ? `${formatMoney(SALARY_MAX)} or more` : formatMoney(value));

/**
 * Two handles on one track, with a small chart of how many jobs pay what.
 * The page updates when a handle is released, the labels while it moves.
 */
export default function SalaryFilter({ min, max, buckets, onChange }) {
  const [draft, setDraft] = useState({ min, max, from: [min, max] });
  if (draft.from[0] !== min || draft.from[1] !== max) setDraft({ min, max, from: [min, max] });

  const tallest = Math.max(1, ...buckets.map((bucket) => bucket.count));
  const commit = () => {
    if (draft.min !== min || draft.max !== max) onChange({ salaryMin: draft.min, salaryMax: draft.max });
  };

  const handle = (side) => ({
    type: 'range',
    min: SALARY_MIN,
    max: SALARY_MAX,
    step: SALARY_STEP,
    value: draft[side],
    onPointerUp: commit,
    onKeyUp: commit,
    onBlur: commit,
    onChange: (event) => {
      const value = Number(event.target.value);
      setDraft((current) =>
        side === 'min'
          ? { ...current, min: Math.min(value, current.max - SALARY_STEP) }
          : { ...current, max: Math.max(value, current.min + SALARY_STEP) },
      );
    },
  });

  return (
    <div>
      <div className="flex h-16 items-end gap-0.5 px-3" aria-hidden="true">
        {buckets.map((bucket) => {
          const inside = bucket.to > draft.min && bucket.from < draft.max;
          return (
            <div key={bucket.from} className="group/bar relative flex h-full flex-1 items-end">
              <span
                className={cn('block w-full rounded-t-[3px] transition-colors duration-150', inside ? 'bg-electric-400' : 'bg-mist-300')}
                style={{ height: `${bucket.count ? Math.max(6, (bucket.count / tallest) * 100) : 2}%` }}
              />
              <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 -translate-x-1/2 rounded-md bg-navy-900 px-2 py-1 text-[0.8125rem] leading-tight whitespace-nowrap text-white opacity-0 transition-opacity group-hover/bar:opacity-100">
                {bucket.count} {bucket.count === 1 ? 'job' : 'jobs'} at {formatMoney(bucket.from)}
              </span>
            </div>
          );
        })}
      </div>
      <div className="dual-range relative h-7">
        <span className="absolute inset-x-3 top-1/2 h-1 -translate-y-1/2 rounded-full bg-mist-300" />
        <span className="absolute inset-x-3 top-1/2 h-1 -translate-y-1/2">
          <span className="absolute h-full rounded-full bg-electric-600" style={{ left: `${share(draft.min)}%`, right: `${100 - share(draft.max)}%` }} />
        </span>
        <input {...handle('min')} id="salary-min" aria-label="Lowest pay" aria-valuetext={label(draft.min)} />
        <input {...handle('max')} id="salary-max" aria-label="Highest pay" aria-valuetext={label(draft.max)} />
      </div>
      <p className="mt-2 flex items-center justify-between text-[0.9375rem] font-semibold text-navy-900">
        <span>{formatMoney(draft.min)}</span>
        <span>{label(draft.max)}</span>
      </p>
      <p className="mt-1 text-sm text-mist-600">Per year in US dollars. Hourly jobs count at full-time hours.</p>
    </div>
  );
}
