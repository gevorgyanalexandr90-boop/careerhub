import { Link, useParams } from 'react-router';
import CompanyLogo, { CompanyCover } from '@/components/brand/CompanyLogo.jsx';
import Benefits from '@/components/companies/Benefits.jsx';
import FollowButton from '@/components/companies/FollowButton.jsx';
import HiringSteps from '@/components/companies/HiringSteps.jsx';
import JobRow from '@/components/jobs/JobRow.jsx';
import Breadcrumbs from '@/components/ui/Breadcrumbs.jsx';
import Button from '@/components/ui/Button.jsx';
import { COMPANIES, COMPANY_BY_SLUG } from '@/data/companies.js';
import { jobsForCompany } from '@/data/jobs/index.js';
import { useDocumentTitle } from '@/hooks/useDocumentTitle.js';
import NotFoundPage from './NotFoundPage.jsx';

const heading = 'text-[1.375rem] font-bold tracking-[-0.02em] font-stretch-[106%]';

/** Other companies in the same sector first, then the ones hiring most. */
function related(company) {
  return COMPANIES.filter((other) => other.slug !== company.slug)
    .sort((a, b) => Number(b.sector === company.sector) - Number(a.sector === company.sector) || jobsForCompany(b.slug).length - jobsForCompany(a.slug).length)
    .slice(0, 3);
}

function CompanyProfile({ company }) {
  useDocumentTitle(company.name);
  const jobs = jobsForCompany(company.slug);
  const facts = [
    ['Industry', company.industry],
    ['Head office', company.hq],
    ['People', company.size],
    ['Founded', company.founded],
    ['Offices', company.offices.map((office) => office.replace(/, .*/, '')).join(', ')],
  ];

  return (
    <article>
      <div className="shell pt-5 pb-4">
        <Breadcrumbs items={[{ label: 'Companies', to: '/companies' }, { label: company.name }]} />
      </div>
      <CompanyCover slug={company.slug} className="h-40 sm:h-56 lg:h-64" />

      <header className="border-b border-mist-200">
        <div className="shell pb-8">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-5">
            <CompanyLogo slug={company.slug} name={company.name} size="xl" className="relative -mt-10 ring-6 ring-white sm:-mt-12" />
            <div className="flex gap-2.5 pt-4">
              <FollowButton company={company} />
              <Button variant="primary" onClick={() => document.getElementById('open-jobs')?.scrollIntoView({ behavior: 'smooth' })}>
                {jobs.length} open {jobs.length === 1 ? 'job' : 'jobs'}
              </Button>
            </div>
          </div>
          <h1 className="type-page mt-5">{company.name}</h1>
          <p className="mt-2 max-w-2xl text-lg text-mist-700">{company.tagline}</p>
          <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
            {facts.map(([term, value]) => (
              <div key={term} className="border-l-2 border-mist-200 pl-4">
                <dt className="text-sm text-mist-600">{term}</dt>
                <dd className="font-semibold text-navy-900">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="shell grid grid-cols-1 gap-x-14 gap-y-12 pt-12 pb-20 lg:grid-cols-[minmax(0,1fr)_20rem] xl:gap-x-20">
        <div className="grid grid-cols-1 gap-12">
          <section>
            <h2 className={heading}>About {company.name}</h2>
            <div className="mt-4 grid max-w-3xl gap-4 text-[1.0625rem] leading-relaxed">
              {company.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section id="open-jobs">
            <h2 className={heading}>Open jobs</h2>
            <ul className="mt-4 overflow-hidden rounded-2xl border border-mist-200 bg-white shadow-card">
              {jobs.map((job) => (
                <JobRow key={job.id} job={job} showCompany={false} />
              ))}
            </ul>
          </section>

          <section>
            <h2 className={heading}>How they work</h2>
            <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-3">
              {company.ways.map((way) => (
                <li key={way.title} className="border-t-2 border-navy-900 pt-4">
                  <h3 className="font-bold">{way.title}</h3>
                  <p className="mt-1.5 text-[0.9375rem]">{way.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className={heading}>Benefits</h2>
            <Benefits benefits={company.benefits} className="mt-5" />
          </section>
        </div>

        <aside className="grid content-start gap-10">
          <section className="rounded-2xl border border-mist-200 bg-white p-6 shadow-card">
            <h2 className="mb-5 font-semibold">How hiring works</h2>
            <HiringSteps steps={company.process} />
          </section>
          <section>
            <h2 className="font-semibold">Similar companies</h2>
            <ul className="mt-3 border-t border-mist-200">
              {related(company).map((other) => (
                <li key={other.slug} className="border-b border-mist-200">
                  <Link to={`/companies/${other.slug}`} className="group flex items-center gap-3.5 rounded-lg py-3.5">
                    <CompanyLogo slug={other.slug} />
                    <span className="min-w-0">
                      <span className="block truncate font-semibold text-navy-900 group-hover:text-electric-600">{other.name}</span>
                      <span className="block truncate text-[0.9375rem] text-mist-600">
                        {other.industry}, {jobsForCompany(other.slug).length} open jobs
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </article>
  );
}

export default function CompanyPage() {
  const { slug } = useParams();
  const company = COMPANY_BY_SLUG[slug];
  if (!company) {
    return (
      <NotFoundPage title="We could not find this company" action={{ to: '/companies', label: 'See all companies' }}>
        It may have moved out, or the link is missing a few letters.
      </NotFoundPage>
    );
  }
  return <CompanyProfile key={slug} company={company} />;
}
