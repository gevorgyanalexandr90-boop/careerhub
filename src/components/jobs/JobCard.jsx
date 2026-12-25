import { Link } from 'react-router';
import CompanyLogo from '@/components/brand/CompanyLogo.jsx';
import { timeAgo } from '@/lib/dates.js';
import { cn } from '@/lib/cn.js';
import ApplyButton from './ApplyButton.jsx';
import JobFacts, { Pay } from './JobFacts.jsx';
import SaveButton from './SaveButton.jsx';

export const CARD =
  'group relative rounded-2xl border border-mist-200 bg-white shadow-card transition-[border-color,box-shadow] duration-200 hover:border-electric-300 hover:shadow-lift has-[.type-card>a:focus-visible]:border-electric-500';

/** Title link that makes the whole card clickable. */
export function CardTitle({ job, as: Heading = 'h3', className }) {
  return (
    <Heading className={cn('type-card', className)}>
      <Link to={`/jobs/${job.id}`} className="outline-none transition-colors group-hover:text-electric-600 after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-electric-500">
        {job.title}
      </Link>
    </Heading>
  );
}

/** Vertical card for grids. `note` replaces the posted date under the company name. */
export default function JobCard({ job, note, headingLevel, className }) {
  return (
    <article className={cn(CARD, '@container flex flex-col p-5', className)}>
      <div className="flex items-start gap-3.5">
        <CompanyLogo slug={job.company} />
        <div className="min-w-0 flex-1 pt-0.5">
          <Link to={`/companies/${job.company}`} className="relative z-10 block truncate rounded-sm text-[0.9375rem] font-semibold text-navy-900 hover:underline">
            {job.companyName}
          </Link>
          <p className="truncate text-sm text-mist-600">{note ?? timeAgo(job.postedAt)}</p>
        </div>
        <SaveButton job={job} className="-mt-1 -mr-2" />
      </div>
      <CardTitle job={job} as={headingLevel} className="mt-4" />
      <JobFacts job={job} showDate={false} className="mt-2 mb-5" />
      <div className="mt-auto grid gap-3 border-t border-mist-200 pt-4 @2xs:flex @2xs:items-center @2xs:justify-between">
        <Pay job={job} />
        <ApplyButton job={job} size="sm" variant="soft" />
      </div>
    </article>
  );
}
