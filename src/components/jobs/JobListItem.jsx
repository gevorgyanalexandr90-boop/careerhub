import { Link } from 'react-router';
import CompanyLogo from '@/components/brand/CompanyLogo.jsx';
import { cn } from '@/lib/cn.js';
import ApplyButton from './ApplyButton.jsx';
import { CARD, CardTitle } from './JobCard.jsx';
import JobFacts, { Pay } from './JobFacts.jsx';
import SaveButton from './SaveButton.jsx';

/** Wide card for search results. Skills that match the search are highlighted. */
export default function JobListItem({ job, highlight = [], className }) {
  return (
    <article className={cn(CARD, '@container p-5 sm:p-6', className)}>
      <div className="flex gap-4 sm:gap-5">
        <CompanyLogo slug={job.company} size="lg" className="max-sm:size-12 max-sm:rounded-[0.625rem]" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <CardTitle job={job} className="sm:text-xl" />
              <Link to={`/companies/${job.company}`} className="relative z-10 mt-0.5 inline-block rounded-sm text-[0.9375rem] font-semibold text-navy-700 hover:underline">
                {job.companyName}
              </Link>
            </div>
            <SaveButton job={job} className="-mt-1.5 -mr-2" />
          </div>
          <JobFacts job={job} className="mt-2.5 max-sm:-ml-16" />
        </div>
      </div>

      <p className="mt-4 line-clamp-2 text-[0.9375rem] sm:ml-19">{job.about[0]}</p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 sm:ml-19">
        <ul className="hidden gap-1.5 whitespace-nowrap @3xl:flex" aria-label="Skills">
          {job.skills.slice(0, 3).map((skill) => (
            <li
              key={skill}
              className={cn(
                'rounded-md px-2 py-0.5 text-sm',
                highlight.includes(skill) ? 'bg-electric-100 font-semibold text-electric-800' : 'bg-mist-100 text-mist-700',
              )}
            >
              {skill}
            </li>
          ))}
        </ul>
        <div className="flex flex-1 items-center justify-between gap-x-5 @3xl:justify-end">
          <Pay job={job} className="text-[1.0625rem]" />
          <ApplyButton job={job} />
        </div>
      </div>
    </article>
  );
}
