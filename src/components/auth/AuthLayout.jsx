import JobBuilding from '@/components/illustration/JobBuilding.jsx';
import { JOBS } from '@/data/jobs/index.js';
import { STATS } from '@/data/stats.js';
import { useMediaQuery } from '@/hooks/useMediaQuery.js';

const NEW_THIS_WEEK = new Set(JOBS.filter((job) => job.daysAgo <= 7).map((job) => job.id));

/** Form on the left, the building on the right on large screens. */
export default function AuthLayout({ title, intro, children }) {
  const wide = useMediaQuery('(width >= 64rem)');
  return (
    <div className="grid lg:min-h-[max(44rem,calc(100dvh-4.5rem))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="flex justify-center px-4.5 py-12 sm:py-16 lg:items-center">
        <div className="w-full max-w-md">
          <h1 className="type-page">{title}</h1>
          <p className="mt-3 text-lg text-mist-600">{intro}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
      {wide && (
        <div className="relative border-b-[10px] border-electric-200 bg-electric-50">
          <JobBuilding
            lit={NEW_THIS_WEEK}
            message={`Lights on: ${STATS.newThisWeek} jobs posted this week`}
            className="absolute inset-0"
            cardClassName="right-10 bottom-32 w-88"
          />
        </div>
      )}
    </div>
  );
}

/** One click into the sample account, so nobody has to type to look around. */
export function DemoAccess({ onClick }) {
  return (
    <div className="mt-8 rounded-2xl bg-mist-100 p-5">
      <p className="font-semibold text-navy-900">Just looking around?</p>
      <p className="mt-1 text-[0.9375rem]">
        Open the demo account to see a dashboard with applications, saved jobs and a full profile.
      </p>
      <button
        type="button"
        onClick={onClick}
        className="mt-4 flex h-11 w-full items-center justify-center rounded-[0.625rem] border border-mist-300 bg-white font-semibold text-navy-900 transition-colors hover:border-navy-300 hover:bg-mist-50"
      >
        Use the demo account
      </button>
    </div>
  );
}
