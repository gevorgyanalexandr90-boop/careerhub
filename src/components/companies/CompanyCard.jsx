import { Link } from 'react-router';
import { MapPin, Users } from 'lucide-react';
import CompanyLogo, { CompanyCover } from '@/components/brand/CompanyLogo.jsx';
import { CARD } from '@/components/jobs/JobCard.jsx';
import { jobsForCompany } from '@/data/jobs/index.js';
import { cn } from '@/lib/cn.js';

export default function CompanyCard({ company, className }) {
  const open = jobsForCompany(company.slug).length;
  return (
    <article className={cn(CARD, 'flex flex-col overflow-hidden', className)}>
      <CompanyCover slug={company.slug} className="h-24" />
      <div className="flex flex-1 flex-col px-5 pb-5">
        <CompanyLogo slug={company.slug} size="lg" className="relative -mt-7 ring-4 ring-white" />
        <h3 className="mt-3.5 text-xl font-bold tracking-[-0.02em] font-stretch-[104%]">
          <Link to={`/companies/${company.slug}`} className="outline-none transition-colors group-hover:text-electric-600 after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-electric-500">
            {company.name}
          </Link>
        </h3>
        <p className="mt-1 text-[0.9375rem]">{company.tagline}</p>
        <ul className="mt-3 mb-5 flex flex-wrap gap-x-4 gap-y-1 text-[0.9375rem] text-mist-600">
          <li className="flex items-center gap-1.5">
            <MapPin className="size-4 text-mist-500" aria-hidden="true" />
            {company.hq.replace(/, .*/, '')}
          </li>
          <li className="flex items-center gap-1.5">
            <Users className="size-4 text-mist-500" aria-hidden="true" />
            {company.size}
          </li>
        </ul>
        <p className="mt-auto flex items-center justify-between border-t border-mist-200 pt-4 text-[0.9375rem]">
          <span>{company.industry}</span>
          <span className="font-semibold text-electric-600">
            {open} open {open === 1 ? 'job' : 'jobs'}
          </span>
        </p>
      </div>
    </article>
  );
}
