import { useState } from 'react';
import JobRow from '@/components/jobs/JobRow.jsx';
import Button from '@/components/ui/Button.jsx';
import Tabs from '@/components/ui/Tabs.jsx';
import { JOB_TYPES } from '@/data/categories.js';
import { FEATURED_JOBS, JOBS } from '@/data/jobs/index.js';
import { EMPTY_FILTERS, filterJobs, jobsPath } from '@/lib/search.js';
import SectionHeading from './SectionHeading.jsx';

const SHOWN = 7;
const LISTS = {
  all: JOBS,
  ...Object.fromEntries(JOB_TYPES.map((type) => [type, filterJobs(JOBS, { ...EMPTY_FILTERS, type: [type] })])),
};
const TABS = [{ id: 'all', label: 'All' }, ...JOB_TYPES.map((type) => ({ id: type, label: type }))];

export default function LatestJobs() {
  const [tab, setTab] = useState('all');
  const list = LISTS[tab];
  // Featured jobs are already shown higher up the page.
  const rows = (tab === 'all' ? list.filter((job) => !FEATURED_JOBS.includes(job)) : list).slice(0, SHOWN);

  return (
    <section className="bg-mist-100 py-16 lg:py-24">
      <div className="shell">
        <SectionHeading title="Latest job listings">New jobs, most recent first.</SectionHeading>
        <Tabs tabs={TABS} value={tab} onChange={setTab} label="Job type" panelId="latest-jobs" className="mt-7 bg-mist-200 sm:w-fit" />
        <div id="latest-jobs" role="tabpanel" aria-labelledby={`latest-jobs-tab-${tab}`} className="mt-4">
          <ul key={tab} className="animate-fade-in overflow-hidden rounded-2xl border border-mist-200 bg-white shadow-card">
            {rows.map((job) => (
              <JobRow key={job.id} job={job} />
            ))}
          </ul>
        </div>
        <div className="mt-7 flex justify-center">
          <Button to={tab === 'all' ? '/jobs' : jobsPath({ type: [tab] })} variant="outline" size="lg">
            {tab === 'all' ? `Browse all ${JOBS.length} jobs` : `See all ${list.length} ${tab.toLowerCase()} jobs`}
          </Button>
        </div>
      </div>
    </section>
  );
}
