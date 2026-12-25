import { useState } from 'react';
import JobCard from '@/components/jobs/JobCard.jsx';
import Button from '@/components/ui/Button.jsx';
import EmptyState from '@/components/ui/EmptyState.jsx';
import Select from '@/components/ui/Select.jsx';
import TextLink from '@/components/ui/TextLink.jsx';
import { useActivity } from '@/context/ActivityContext.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import { JOB_BY_ID } from '@/data/jobs/index.js';
import { useDocumentTitle } from '@/hooks/useDocumentTitle.js';
import { formatShortDate } from '@/lib/dates.js';
import { cn } from '@/lib/cn.js';

const SORTS = [
  { value: 'recent', label: 'Recently saved' },
  { value: 'closing', label: 'Closing soonest' },
  { value: 'pay', label: 'Highest pay' },
];

const ORDER = {
  recent: () => 0,
  closing: (a, b) => a.closesAt - b.closesAt,
  pay: (a, b) => b.yearly[1] - a.yearly[1],
};

export default function SavedJobsPage() {
  useDocumentTitle('Saved jobs');
  const { user } = useAuth();
  const { saved } = useActivity();
  const [sort, setSort] = useState('recent');
  const jobs = saved
    .map((entry) => JOB_BY_ID[entry.id])
    .filter(Boolean)
    .sort(ORDER[sort]);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div>
          <h1 className="type-page">Saved jobs</h1>
          <p className="mt-2 text-lg text-mist-600">
            {jobs.length > 0 ? `${jobs.length} ${jobs.length === 1 ? 'job' : 'jobs'}, with the date each one closes.` : 'Jobs you want to come back to.'}
          </p>
        </div>
        {jobs.length > 1 && <Select id="saved-sort" label="Sort by" variant="compact" align="right" value={sort} options={SORTS} onChange={setSort} />}
      </div>

      {!user && jobs.length > 0 && (
        <p className="mt-6 rounded-xl border border-electric-200 bg-electric-50 px-4 py-3 text-navy-900">
          <TextLink to="/register" state={{ from: '/saved' }}>
            Create an account
          </TextLink>{' '}
          to keep this list next to your applications. Your saved jobs move with you.
        </p>
      )}

      {jobs.length > 0 ? (
        <ul className={cn('mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5', !user && 'lg:grid-cols-3')}>
          {jobs.map((job) => (
            <li key={job.id} className="flex animate-fade-in">
              <JobCard job={job} note={`Closes ${formatShortDate(job.closesAt)}`} headingLevel="h2" className="w-full" />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState scene="design" variant={3} title="Nothing saved yet" className="mt-7" actions={<Button to="/jobs">Find jobs</Button>}>
          Press the bookmark on any job and it will wait for you here, with its closing date.
        </EmptyState>
      )}
    </>
  );
}
