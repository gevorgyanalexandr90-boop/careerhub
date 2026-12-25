import { Link } from 'react-router';
import CompanyLogo from '@/components/brand/CompanyLogo.jsx';
import { timeAgo } from '@/lib/dates.js';
import { placeLabel } from '@/lib/places.js';
import { cn } from '@/lib/cn.js';
import ApplyButton from './ApplyButton.jsx';
import { Pay } from './JobFacts.jsx';
import SaveButton from './SaveButton.jsx';

/** One line in a list of jobs. Company pages leave the company out. */
export default function JobRow({ job, showCompany = true }) {
  return (
    <li
      className={cn(
        'group relative grid items-center gap-x-4 gap-y-1 border-b border-mist-200 px-4 py-4 transition-colors last:border-b-0 hover:bg-mist-50 sm:px-6',
        showCompany
          ? 'grid-cols-[auto_minmax(0,1fr)_auto] md:grid-cols-[auto_minmax(0,1.7fr)_minmax(0,1fr)_auto_auto]'
          : 'grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_auto_auto]',
      )}
    >
      {showCompany && <CompanyLogo slug={job.company} className="max-md:row-span-2 max-md:self-start" />}
      <div className="min-w-0">
        <h3 className="text-[1.0625rem] leading-snug font-semibold tracking-[-0.01em] text-navy-900">
          <Link to={`/jobs/${job.id}`} className="outline-none transition-colors group-hover:text-electric-600 after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-electric-500">
            {job.title}
          </Link>
        </h3>
        <p className="mt-0.5 truncate text-[0.9375rem] text-mist-600">
          {showCompany ? (
            <Link to={`/companies/${job.company}`} className="relative z-10 rounded-sm font-medium text-navy-700 hover:underline">
              {job.companyName}
            </Link>
          ) : (
            job.categoryName
          )}
          <span className="md:hidden">, {placeLabel(job)}</span>
          <span className="hidden md:inline">, {timeAgo(job.postedAt).toLowerCase()}</span>
        </p>
      </div>
      <div className="hidden min-w-0 text-[0.9375rem] text-mist-600 md:block">
        <p className="truncate">{placeLabel(job)}</p>
        <p>{job.type}</p>
      </div>
      <Pay job={job} className={cn('text-[0.9375rem] max-md:row-start-2 lg:min-w-40 lg:text-right', showCompany ? 'max-md:col-start-2' : 'max-md:col-start-1')} />
      <div className={cn('flex items-center gap-1 max-md:row-span-2 max-md:row-start-1 max-md:self-center', showCompany ? 'max-md:col-start-3' : 'max-md:col-start-2')}>
        <SaveButton job={job} />
        <ApplyButton job={job} size="sm" variant="soft" className="max-sm:hidden" />
      </div>
    </li>
  );
}
