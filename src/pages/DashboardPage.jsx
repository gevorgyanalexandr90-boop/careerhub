import { Link } from 'react-router';
import { ArrowUpRight, CalendarDays, Check, ChevronRight, Clock, Trash2, Users } from 'lucide-react';
import ApplicationsChart from '@/components/account/ApplicationsChart.jsx';
import Panel from '@/components/account/Panel.jsx';
import { StageTrack, StatusBadge } from '@/components/account/Status.jsx';
import CompanyLogo from '@/components/brand/CompanyLogo.jsx';
import WindowScene from '@/components/illustration/WindowScene.jsx';
import JobCard from '@/components/jobs/JobCard.jsx';
import Button from '@/components/ui/Button.jsx';
import TextLink from '@/components/ui/TextLink.jsx';
import { useActivity } from '@/context/ActivityContext.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import { useToast } from '@/context/ToastContext.jsx';
import { COMPANY_BY_SLUG } from '@/data/companies.js';
import { JOB_BY_ID, JOBS, jobsForCompany } from '@/data/jobs/index.js';
import { useDocumentTitle } from '@/hooks/useDocumentTitle.js';
import { STAGES } from '@/lib/applications.js';
import { formatTime, formatWeekday, timeAgo, timeUntil } from '@/lib/dates.js';
import { profileSteps, profileStrength } from '@/lib/profile.js';
import { filterJobs, filtersFromParams, recommendJobs } from '@/lib/search.js';
import { cn } from '@/lib/cn.js';

const list = new Intl.ListFormat('en');

function greeting() {
  const hour = new Date().getHours();
  if (hour < 5) return 'Good evening';
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

function summary(applications, interview) {
  const count = (status) => applications.filter((application) => application.status === status).length;
  const parts = [];
  if (interview) parts.push('an interview coming up');
  const named = (number) => `${number} ${number === 1 ? 'application' : 'applications'}`;
  if (count('review')) parts.push(`${named(count('review'))} in review`);
  if (count('submitted')) parts.push(`${count('review') ? count('submitted') : named(count('submitted'))} waiting to be opened`);
  if (parts.length === 0) return 'Your applications, saved searches and new jobs show up here.';
  return `You have ${list.format(parts)}.`;
}

function NextInterview({ application }) {
  const job = JOB_BY_ID[application.jobId];
  const { interview } = application;
  return (
    <section className="grid overflow-hidden rounded-2xl bg-navy-900 text-white sm:grid-cols-[minmax(0,1fr)_13rem]">
      <div className="p-6 sm:p-7">
        <h2 className="text-lg font-bold text-white">Next interview, {timeUntil(interview.at).toLowerCase()}</h2>
        <p className="mt-3 text-[1.625rem] leading-tight font-bold tracking-[-0.026em] font-stretch-[108%]">{formatWeekday(interview.at)}</p>
        <ul className="mt-3 grid gap-1.5 text-navy-200">
          <li className="flex items-center gap-2.5">
            <Clock className="size-4.5 shrink-0" aria-hidden="true" />
            {formatTime(interview.at)}, {interview.minutes} minutes, {interview.kind.toLowerCase()}
          </li>
          <li className="flex items-center gap-2.5">
            <CalendarDays className="size-4.5 shrink-0" aria-hidden="true" />
            <span className="min-w-0">
              {job.title} at {job.companyName}
            </span>
          </li>
          <li className="flex items-center gap-2.5">
            <Users className="size-4.5 shrink-0" aria-hidden="true" />
            {interview.people}
          </li>
        </ul>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <Button to={`/applications?open=${application.id}`} variant="white">
            Open application
          </Button>
          <Button to="/advice/tell-me-about-yourself" className="bg-white/12 hover:bg-white/20">
            Prepare for it
          </Button>
        </div>
      </div>
      <div className="flex items-center justify-center bg-navy-800 p-6 max-sm:hidden">
        <WindowScene category={job.category} variant={1} />
      </div>
    </section>
  );
}

function FirstSteps() {
  return (
    <section className="grid overflow-hidden rounded-2xl bg-navy-900 text-white sm:grid-cols-[minmax(0,1fr)_13rem]">
      <div className="p-6 sm:p-7">
        <h2 className="text-[1.625rem] leading-tight font-bold tracking-[-0.026em] text-white font-stretch-[108%]">Send your first application</h2>
        <p className="mt-3 max-w-md text-navy-200">Find a job you like and press Apply Now. From then on, every step it takes shows up here.</p>
        <Button to="/jobs" variant="white" className="mt-6">
          Find jobs
        </Button>
      </div>
      <div className="flex items-center justify-center bg-navy-800 p-6 max-sm:hidden">
        <WindowScene category="people" variant={3} />
      </div>
    </section>
  );
}

function StageSummary({ applications }) {
  return (
    <ul className="grid grid-cols-2 overflow-hidden rounded-2xl border border-mist-200 bg-white shadow-card sm:grid-cols-4">
      {STAGES.map((stage, index) => {
        const count = applications.filter((application) => application.status === stage.id).length;
        return (
          <li key={stage.id} className={cn('border-mist-200', index % 2 && 'border-l', index > 1 && 'max-sm:border-t', index === 2 && 'sm:border-l')}>
            <Link to={`/applications?stage=${stage.id}`} className="group block h-full p-5 -outline-offset-2 transition-colors hover:bg-mist-50">
              <span className={cn('block text-4xl leading-none font-bold tracking-[-0.045em] font-stretch-[112%]', count ? 'text-navy-900' : 'text-mist-500')}>{count}</span>
              <span className="mt-2 flex items-center gap-1 text-[0.9375rem] font-semibold text-mist-700 group-hover:text-electric-600">
                {stage.label}
                <ChevronRight className="size-4" aria-hidden="true" />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function ProfileStrength({ user }) {
  const steps = profileSteps(user);
  const strength = profileStrength(user);
  const open = steps.filter((step) => !step.done).slice(0, 3);
  return (
    <Panel title="Profile" action={<TextLink to="/profile">Edit</TextLink>}>
      <div className="flex items-center gap-4">
        <p className="text-4xl leading-none font-bold tracking-[-0.045em] text-navy-900 font-stretch-[112%]">{strength}%</p>
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-mist-200" role="progressbar" aria-valuenow={strength} aria-valuemin={0} aria-valuemax={100} aria-label="Profile complete">
          <div className="h-full rounded-full bg-electric-600 transition-[width] duration-500 ease-soft" style={{ width: `${strength}%` }} />
        </div>
      </div>
      {open.length > 0 ? (
        <ul className="mt-4 grid gap-1">
          {open.map((step) => (
            <li key={step.id}>
              <Link to={`/profile#${step.id}`} className="group flex min-h-11 items-center gap-3 rounded-lg text-[0.9375rem] font-medium text-navy-900 hover:text-electric-600">
                <span className="size-5 shrink-0 rounded-full border-2 border-mist-300 group-hover:border-electric-500" aria-hidden="true" />
                {step.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 flex items-center gap-2 text-[0.9375rem]">
          <Check className="size-5 text-good-600" aria-hidden="true" />
          Complete. Employers see everything they need.
        </p>
      )}
    </Panel>
  );
}

function SavedSearches({ searches, onRemove }) {
  return (
    <Panel id="searches" title="Saved searches">
      {searches.length === 0 ? (
        <p className="text-[0.9375rem]">
          Search for jobs, set your filters and press Save search. New matches are counted here. <TextLink to="/jobs">Find jobs</TextLink>
        </p>
      ) : (
        <ul className="-my-2 divide-y divide-mist-200">
          {searches.map((search) => {
            const jobs = filterJobs(JOBS, filtersFromParams(new URLSearchParams(search.query)));
            const fresh = jobs.filter((job) => job.postedAt >= new Date(search.at)).length;
            return (
              <li key={search.id} className="flex items-center gap-2">
                <Link to={`/jobs?${search.query}`} className="group min-w-0 flex-1 rounded-lg py-3">
                  <span className="block font-semibold text-navy-900 group-hover:text-electric-600">{search.name}</span>
                  <span className="block text-[0.9375rem] text-mist-600">
                    {jobs.length} open{fresh > 0 && <span className="font-semibold text-good-700">, {fresh} new</span>}
                  </span>
                </Link>
                <button type="button" onClick={() => onRemove(search)} aria-label={`Delete saved search ${search.name}`} className="-mr-2 grid size-11 shrink-0 place-items-center rounded-lg text-mist-500 hover:bg-bad-50 hover:text-bad-600">
                  <Trash2 className="size-4.5" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}

function Following({ slugs }) {
  const companies = slugs.map((slug) => COMPANY_BY_SLUG[slug]).filter(Boolean).slice(0, 4);
  return (
    <Panel title="Following" action={<TextLink to="/companies">Browse</TextLink>}>
      {companies.length === 0 ? (
        <p className="text-[0.9375rem]">Follow a company from its profile and its newest job appears here.</p>
      ) : (
        <ul className="-my-1 grid grid-cols-1 gap-1">
          {companies.map((company) => {
            const [newest] = jobsForCompany(company.slug);
            return (
              <li key={company.slug}>
                <Link to={newest ? `/jobs/${newest.id}` : `/companies/${company.slug}`} className="group flex items-center gap-3.5 rounded-lg py-2">
                  <CompanyLogo slug={company.slug} size="sm" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.9375rem] font-semibold text-navy-900 group-hover:text-electric-600">{newest?.title ?? company.name}</span>
                    <span className="block truncate text-sm text-mist-600">
                      {company.name}
                      {newest && `, ${timeAgo(newest.postedAt).toLowerCase()}`}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}

export default function DashboardPage() {
  useDocumentTitle('Dashboard');
  const { user } = useAuth();
  const { applications, searches, following, viewed, removeSearch, saveSearch } = useActivity();
  const toast = useToast();

  const interview = applications.find((application) => application.status === 'interview' && application.interview && new Date(application.interview.at) > new Date());
  const appliedIds = applications.map((application) => application.jobId);
  // Someone with few applications has room for more suggestions.
  const busy = applications.length > 2;
  const picks = recommendJobs(JOBS, user, { exclude: appliedIds, limit: busy ? 3 : 4 });
  const recent = viewed.map((id) => JOB_BY_ID[id]).filter((job) => job && !appliedIds.includes(job.id)).slice(0, 4);

  const forgetSearch = (search) => {
    removeSearch(search.id);
    toast({ title: 'Saved search deleted', text: search.name, tone: 'info', action: { label: 'Undo', onClick: () => saveSearch(search.name, search.query) } });
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div>
          <h1 className="type-page">
            {greeting()}, {user.name.split(' ')[0]}
          </h1>
          <p className="mt-2 text-lg text-mist-600">{summary(applications, interview)}</p>
        </div>
        <Button to="/jobs">
          Find jobs
          <ArrowUpRight className="size-4.5" aria-hidden="true" />
        </Button>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="grid grid-cols-1 content-start gap-5">
          {interview ? <NextInterview application={interview} /> : applications.length === 0 && <FirstSteps />}
          <StageSummary applications={applications} />

          <section className="mt-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 className="text-[1.375rem] font-bold tracking-[-0.022em] font-stretch-[106%]">Picked for you</h2>
              <TextLink to="/profile#preferences">Change what you see</TextLink>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {picks.map(({ job, shared }, index) => (
                <JobCard
                  key={job.id}
                  job={job}
                  note={shared.length ? `Matches ${list.format(shared.slice(0, 2))}` : timeAgo(job.postedAt)}
                  className={busy && index === 2 && 'sm:hidden'}
                />
              ))}
            </div>
          </section>

          {applications.length > 0 && (
            <Panel title="Recent applications" action={<TextLink to="/applications">See all {applications.length}</TextLink>} className="mt-3">
              <ul className="-my-1 divide-y divide-mist-200">
                {applications.slice(0, 5).map((application) => {
                  const job = JOB_BY_ID[application.jobId];
                  if (!job) return null;
                  return (
                    <li key={application.id}>
                      <Link to={`/applications?open=${application.id}`} className="group flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg py-3.5">
                        <CompanyLogo slug={job.company} size="sm" />
                        <span className="min-w-40 flex-1">
                          <span className="block truncate font-semibold text-navy-900 group-hover:text-electric-600">{job.title}</span>
                          <span className="block truncate text-[0.9375rem] text-mist-600">
                            {job.companyName}, sent {timeAgo(application.appliedAt).toLowerCase()}
                          </span>
                        </span>
                        <StageTrack application={application} className="max-sm:hidden" />
                        <StatusBadge status={application.status} className="max-sm:ml-14 sm:w-30 sm:justify-center" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Panel>
          )}
        </div>

        <div className="grid grid-cols-1 content-start gap-5 md:max-xl:grid-cols-2">
          <ProfileStrength user={user} />
          <Panel title="Applications by week">
            <ApplicationsChart applications={applications} />
          </Panel>
          <SavedSearches searches={searches} onRemove={forgetSearch} />
          <Following slugs={following} />
          {recent.length > 0 && (
            <Panel title="Recently viewed" className="md:max-xl:col-span-2">
              <ul className="-my-1 grid grid-cols-1 gap-1 md:max-xl:grid-cols-2">
                {recent.map((job) => (
                  <li key={job.id}>
                    <Link to={`/jobs/${job.id}`} className="group flex items-center gap-3.5 rounded-lg py-2">
                      <CompanyLogo slug={job.company} size="sm" />
                      <span className="min-w-0">
                        <span className="block truncate text-[0.9375rem] font-semibold text-navy-900 group-hover:text-electric-600">{job.title}</span>
                        <span className="block truncate text-sm text-mist-600">{job.companyName}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Panel>
          )}
        </div>
      </div>
    </>
  );
}
