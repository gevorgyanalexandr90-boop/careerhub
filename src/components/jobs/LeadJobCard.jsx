import { Link } from 'react-router';
import CompanyLogo, { CompanyCover } from '@/components/brand/CompanyLogo.jsx';
import { timeAgo } from '@/lib/dates.js';
import { cn } from '@/lib/cn.js';
import ApplyButton from './ApplyButton.jsx';
import { CARD, CardTitle } from './JobCard.jsx';
import JobFacts, { Pay } from './JobFacts.jsx';
import SaveButton from './SaveButton.jsx';

/** The first featured job: company artwork on top, more text below. */
export default function LeadJobCard({ job, className }) {
  return (
    <article className={cn(CARD, 'flex flex-col overflow-hidden', className)}>
      <CompanyCover slug={job.company} className="h-40 sm:h-44" />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center gap-3.5">
          <CompanyLogo slug={job.company} />
          <div className="min-w-0 flex-1">
            <Link to={`/companies/${job.company}`} className="relative z-10 block truncate rounded-sm text-[0.9375rem] font-semibold text-navy-900 hover:underline">
              {job.companyName}
            </Link>
            <p className="text-sm text-mist-600">{timeAgo(job.postedAt)}</p>
          </div>
          <SaveButton job={job} className="-mr-2" />
        </div>
        <CardTitle job={job} className="mt-4 text-[1.375rem] tracking-[-0.02em] sm:text-2xl" />
        <JobFacts job={job} showDate={false} className="mt-2.5" />
        <p className="mt-4 mb-6 max-w-prose">{job.about[0]}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-mist-200 pt-5">
          <Pay job={job} className="text-lg" />
          <ApplyButton job={job} />
        </div>
      </div>
    </article>
  );
}
