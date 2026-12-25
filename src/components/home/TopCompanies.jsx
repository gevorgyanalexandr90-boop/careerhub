import { Link } from 'react-router';
import { ChevronRight } from 'lucide-react';
import CompanyLogo from '@/components/brand/CompanyLogo.jsx';
import { COMPANIES } from '@/data/companies.js';
import { jobsForCompany } from '@/data/jobs/index.js';
import SectionHeading from './SectionHeading.jsx';

const TOP = COMPANIES.map((company) => ({ ...company, open: jobsForCompany(company.slug).length }))
  .sort((a, b) => b.open - a.open || a.name.localeCompare(b.name))
  .slice(0, 10);

/** Laid out like the directory board in a lobby: name, trade, city, openings. */
export default function TopCompanies() {
  return (
    <section className="shell py-16 lg:py-24">
      <SectionHeading title="Top companies hiring now" link={{ to: '/companies', label: `See all ${COMPANIES.length} companies` }}>
        Read how they work, what they offer and how they hire before you apply.
      </SectionHeading>
      <ul className="mt-8 grid grid-cols-1 border-t border-mist-300 lg:grid-cols-2 lg:gap-x-16">
        {TOP.map((company) => (
          <li key={company.slug} className="border-b border-mist-300">
            <Link to={`/companies/${company.slug}`} className="group flex items-center gap-4 rounded-xl py-4 outline-offset-2 sm:gap-5">
              <CompanyLogo slug={company.slug} size="lg" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-lg font-bold tracking-[-0.015em] text-navy-900 transition-colors group-hover:text-electric-600">{company.name}</span>
                <span className="block truncate text-[0.9375rem] text-mist-600">
                  {company.industry} in {company.hq.replace(/, .*/, '')}
                </span>
              </span>
              <span className="shrink-0 text-right text-[0.9375rem] text-mist-600">
                <span className="font-bold text-navy-900">{company.open}</span> open {company.open === 1 ? 'job' : 'jobs'}
              </span>
              <ChevronRight className="size-5 shrink-0 text-mist-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-electric-600" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
