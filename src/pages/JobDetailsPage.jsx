import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { Briefcase, Building2, CalendarClock, Check, CircleCheck, Clock, Laptop, MapPin, Signal, Share2, Users } from 'lucide-react';
import CompanyLogo from '@/components/brand/CompanyLogo.jsx';
import Benefits from '@/components/companies/Benefits.jsx';
import HiringSteps from '@/components/companies/HiringSteps.jsx';
import ApplyButton from '@/components/jobs/ApplyButton.jsx';
import JobCard from '@/components/jobs/JobCard.jsx';
import { Pay } from '@/components/jobs/JobFacts.jsx';
import PayComparison from '@/components/jobs/PayComparison.jsx';
import SaveButton from '@/components/jobs/SaveButton.jsx';
import Breadcrumbs from '@/components/ui/Breadcrumbs.jsx';
import Button from '@/components/ui/Button.jsx';
import TextLink from '@/components/ui/TextLink.jsx';
import { useActivity } from '@/context/ActivityContext.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import { useToast } from '@/context/ToastContext.jsx';
import { COMPANY_BY_SLUG } from '@/data/companies.js';
import { JOB_BY_ID, JOBS, jobsForCompany } from '@/data/jobs/index.js';
import { useDocumentTitle } from '@/hooks/useDocumentTitle.js';
import { formatShortDate, timeAgo, timeUntil } from '@/lib/dates.js';
import { placeLabel } from '@/lib/places.js';
import { formatPay, payPeriod } from '@/lib/salary.js';
import { jobsPath, sharedSkills, similarJobs } from '@/lib/search.js';
import { cn } from '@/lib/cn.js';
import NotFoundPage from './NotFoundPage.jsx';

function Section({ title, children, className }) {
  return (
    <section className={cn('border-t border-mist-200 pt-8', className)}>
      <h2 className="text-[1.375rem] font-bold tracking-[-0.02em] font-stretch-[106%]">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function BulletList({ items }) {
  return (
    <ul className="grid gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check className="mt-1 size-4.5 shrink-0 text-electric-600" strokeWidth={2.6} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Fact({ icon: Icon, label, children }) {
  return (
    <div className="relative min-w-0 pl-8">
      <dt className="text-sm text-mist-600">
        <Icon className="absolute top-0.5 left-0 size-5 text-mist-500" aria-hidden="true" />
        {label}
      </dt>
      <dd className="font-semibold text-navy-900">{children}</dd>
    </div>
  );
}

function ShareButton({ job }) {
  const toast = useToast();
  const share = async () => {
    const lines = [`${job.title} at ${job.companyName}`, `${placeLabel(job)}, ${job.type}, ${formatPay(job)} ${payPeriod(job)}`];
    // The single-file build has no address of its own to point to.
    if (import.meta.env.MODE !== 'single') lines.push(window.location.href);
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      toast({ title: 'Job details copied', text: 'Paste them into a message to share this job.' });
    } catch {
      toast({ title: 'Copying is blocked here', text: 'Your browser did not allow access to the clipboard.', tone: 'error' });
    }
  };
  return (
    <Button variant="outline" onClick={share} className="max-sm:w-11 max-sm:px-0">
      <Share2 className="size-4.5" aria-hidden="true" />
      <span className="max-sm:sr-only">Share</span>
    </Button>
  );
}

function SkillList({ job }) {
  const { user } = useAuth();
  const mine = sharedSkills(job, user?.skills ?? []);
  return (
    <div>
      <ul className="flex flex-wrap gap-2">
        {job.skills.map((skill) => {
          const known = mine.includes(skill);
          return (
            <li key={skill} className={cn('inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[0.9375rem]', known ? 'bg-good-50 font-semibold text-good-700' : 'bg-mist-100 text-navy-900')}>
              {known && <CircleCheck className="size-4" aria-hidden="true" />}
              {skill}
            </li>
          );
        })}
      </ul>
      {user && (
        <p className="mt-3 text-[0.9375rem]">
          {mine.length > 0 ? `Your profile lists ${mine.length} of these ${job.skills.length} skills.` : 'None of these skills are on your profile yet.'}{' '}
          <TextLink to="/profile">Edit your skills</TextLink>
        </p>
      )}
    </div>
  );
}

function JobDetails({ job }) {
  useDocumentTitle(`${job.title} at ${job.companyName}`);
  const { markViewed } = useActivity();
  const company = COMPANY_BY_SLUG[job.company];
  const openJobs = jobsForCompany(job.company).length;
  const similar = similarJobs(JOBS, job);

  useEffect(() => {
    markViewed(job.id);
  }, [job.id, markViewed]);

  return (
    <article>
      <header className="border-b border-mist-200 bg-mist-100">
        <div className="shell pt-6 pb-9 sm:pb-11 lg:min-h-80">
          <Breadcrumbs
            items={[
              { label: 'Find jobs', to: '/jobs' },
              { label: job.categoryName, to: jobsPath({ category: [job.category] }) },
              { label: job.title },
            ]}
          />
          <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:gap-7 lg:pr-100 xl:pr-108">
            <CompanyLogo slug={job.company} name={job.companyName} size="xl" />
            <div className="min-w-0 flex-1">
              <h1 className="type-page">{job.title}</h1>
              <Link to={`/companies/${job.company}`} className="mt-1.5 inline-block rounded-sm text-lg font-semibold text-electric-600 hover:underline">
                {job.companyName}
              </Link>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.9375rem]">
                <li className="flex items-center gap-1.5">
                  {job.remote ? <Laptop className="size-4.5 text-mist-500" aria-hidden="true" /> : <MapPin className="size-4.5 text-mist-500" aria-hidden="true" />}
                  {placeLabel(job)}
                </li>
                <li className="flex items-center gap-1.5">
                  <Briefcase className="size-4.5 text-mist-500" aria-hidden="true" />
                  {job.type}
                </li>
                <li className="flex items-center gap-1.5">
                  <Clock className="size-4.5 text-mist-500" aria-hidden="true" />
                  Posted {timeAgo(job.postedAt).toLowerCase()}
                </li>
                <li className="flex items-center gap-1.5">
                  <Users className="size-4.5 text-mist-500" aria-hidden="true" />
                  {job.applicants} applicants
                </li>
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <ApplyButton job={job} className="px-8" />
                <SaveButton job={job} labelled />
                <ShareButton job={job} />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="shell grid grid-cols-1 gap-x-14 gap-y-12 pt-10 pb-16 lg:grid-cols-[minmax(0,1fr)_22rem] xl:gap-x-20">
        <div className="grid max-w-3xl gap-9">
          <section>
            <h2 className="text-[1.375rem] font-bold tracking-[-0.02em] font-stretch-[106%]">Job description</h2>
            <div className="mt-4 grid gap-4 text-[1.0625rem] leading-relaxed">
              {job.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
          <Section title="Responsibilities">
            <BulletList items={job.responsibilities} />
          </Section>
          <Section title="Requirements">
            <BulletList items={job.requirements} />
            {job.nice.length > 0 && (
              <>
                <h3 className="mt-7 font-semibold">Good to have, not required</h3>
                <ul className="mt-2 grid list-disc gap-1.5 pl-5 marker:text-mist-400">
                  {job.nice.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}
          </Section>
          <Section title="Skills">
            <SkillList job={job} />
          </Section>
          <Section title="Benefits">
            <Benefits benefits={company.benefits} />
          </Section>
          <Section title="How hiring works">
            <HiringSteps steps={company.process} />
          </Section>
        </div>

        <aside className="grid content-start gap-6 lg:-mt-54 lg:self-start" aria-label="Job summary">
          <section className="rounded-2xl border border-mist-200 bg-white p-6 shadow-card">
            <h2 className="font-semibold">Salary</h2>
            <p className="mt-1 text-[1.75rem] leading-tight font-bold tracking-[-0.03em] text-navy-900 font-stretch-[108%]">
              {formatPay(job)} <span className="text-base font-normal tracking-normal text-mist-600 font-stretch-100%">{payPeriod(job)}</span>
            </p>
            <div className="mt-4">
              <PayComparison job={job} />
            </div>
          </section>

          <section className="rounded-2xl border border-mist-200 bg-white p-6 shadow-card">
            <h2 className="font-semibold">At a glance</h2>
            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-1">
              <Fact icon={Signal} label="Experience">
                {job.level}
              </Fact>
              <Fact icon={Building2} label="Workplace">
                {job.workplace}
              </Fact>
              <Fact icon={CalendarClock} label="Apply by">
                {formatShortDate(job.closesAt)} <span className="font-normal text-mist-600">({timeUntil(job.closesAt).toLowerCase()})</span>
              </Fact>
            </dl>
          </section>

          <section className="rounded-2xl border border-mist-200 bg-white p-6 shadow-card">
            <h2 className="font-semibold">Company information</h2>
            <div className="mt-4 flex items-center gap-3.5">
              <CompanyLogo slug={company.slug} />
              <div className="min-w-0">
                <p className="truncate font-bold text-navy-900">{company.name}</p>
                <p className="truncate text-[0.9375rem] text-mist-600">{company.industry}</p>
              </div>
            </div>
            <p className="mt-4 text-[0.9375rem]">{company.about[0]}</p>
            <dl className="mt-4 grid gap-1.5 text-[0.9375rem]">
              {[
                ['Head office', company.hq],
                ['People', company.size],
                ['Founded', company.founded],
              ].map(([term, value]) => (
                <div key={term} className="flex justify-between gap-4">
                  <dt className="text-mist-600">{term}</dt>
                  <dd className="text-right font-medium text-navy-900">{value}</dd>
                </div>
              ))}
            </dl>
            <Button to={`/companies/${company.slug}`} variant="soft" className="mt-5 w-full">
              See all {openJobs} open {openJobs === 1 ? 'job' : 'jobs'}
            </Button>
          </section>
        </aside>
      </div>

      <section className="bg-mist-100 py-14 max-lg:pb-32 lg:py-20">
        <div className="shell">
          <h2 className="type-section">Similar jobs</h2>
          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {similar.map((other) => (
              <JobCard key={other.id} job={other} />
            ))}
          </div>
        </div>
      </section>

      <div className="sticky bottom-0 z-30 border-t border-mist-200 bg-white lg:hidden">
        <div className="shell flex items-center justify-between gap-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <Pay job={job} className="leading-tight max-sm:whitespace-normal" />
          <ApplyButton job={job} className="px-7" />
        </div>
      </div>
    </article>
  );
}

export default function JobDetailsPage() {
  const { jobId } = useParams();
  const job = JOB_BY_ID[jobId];
  if (!job) {
    return (
      <NotFoundPage title="This job is no longer open" action={{ to: '/jobs', label: 'See open jobs' }}>
        It may have been filled, or the link is missing a few letters.
      </NotFoundPage>
    );
  }
  return <JobDetails key={job.id} job={job} />;
}
