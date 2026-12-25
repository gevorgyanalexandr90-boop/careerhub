import { useMemo } from 'react';
import { daysBetween, daysFromToday, formatShortDate } from '@/lib/dates.js';
import { cn } from '@/lib/cn.js';

const WEEKS = 8;

/** Applications sent per week, for the last eight weeks. */
export default function ApplicationsChart({ applications }) {
  const weeks = useMemo(() => {
    const list = Array.from({ length: WEEKS }, (_, index) => {
      const back = WEEKS - 1 - index;
      return { from: daysFromToday(-(back * 7 + 6)), to: daysFromToday(-back * 7), count: 0 };
    });
    for (const application of applications) {
      const index = WEEKS - 1 - Math.floor(daysBetween(application.appliedAt, new Date()) / 7);
      if (list[index]) list[index].count += 1;
    }
    return list;
  }, [applications]);

  const tallest = Math.max(3, ...weeks.map((week) => week.count));
  const total = weeks.reduce((sum, week) => sum + week.count, 0);
  const latest = weeks[WEEKS - 1].count;

  return (
    <figure>
      <figcaption className="text-[0.9375rem]">
        {latest > 0 ? `You sent ${latest} in the last seven days` : 'None sent in the last seven days'}, and {total} in eight weeks.
      </figcaption>
      <ol className="mt-4 flex h-28 items-end gap-2 border-b border-mist-300" aria-label="Applications per week">
        {weeks.map((week, index) => (
          <li key={week.from.getTime()} className="group/bar relative flex h-full flex-1 flex-col items-center justify-end outline-none" tabIndex={0} aria-label={`${formatShortDate(week.from)} to ${formatShortDate(week.to)}: ${week.count}`}>
            {week.count > 0 && <span className="mb-1 text-sm font-semibold text-navy-900">{week.count}</span>}
            <span
              className={cn('block w-full max-w-9 rounded-t-[4px] transition-colors', index === WEEKS - 1 ? 'bg-electric-600' : 'bg-electric-300', 'group-hover/bar:bg-electric-700 group-focus-visible/bar:bg-electric-700')}
              style={{ height: week.count ? `${(week.count / tallest) * 76}%` : '2px' }}
            />
            <span
              className={cn(
                'pointer-events-none absolute bottom-full z-10 mb-1 rounded-lg bg-navy-900 px-2.5 py-1.5 text-[0.8125rem] leading-snug whitespace-nowrap text-white opacity-0 transition-opacity group-hover/bar:opacity-100 group-focus-visible/bar:opacity-100',
                index < 2 && 'left-0',
                index > WEEKS - 3 && 'right-0',
              )}
            >
              {formatShortDate(week.from)} to {formatShortDate(week.to)}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-2 flex justify-between text-sm text-mist-600" aria-hidden="true">
        <span>{formatShortDate(weeks[0].from)}</span>
        <span>This week</span>
      </p>
    </figure>
  );
}
