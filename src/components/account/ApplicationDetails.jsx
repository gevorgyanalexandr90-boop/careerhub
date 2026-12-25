import { useState } from 'react';
import { Link } from 'react-router';
import { CalendarDays, FileText } from 'lucide-react';
import CompanyLogo from '@/components/brand/CompanyLogo.jsx';
import Button from '@/components/ui/Button.jsx';
import ConfirmDialog from '@/components/ui/ConfirmDialog.jsx';
import Disclosure from '@/components/ui/Disclosure.jsx';
import { TextArea } from '@/components/ui/Field.jsx';
import { useActivity } from '@/context/ActivityContext.jsx';
import { useToast } from '@/context/ToastContext.jsx';
import { JOB_BY_ID } from '@/data/jobs/index.js';
import { isActive, startLabel, STATUS } from '@/lib/applications.js';
import { formatShortDate, formatTime, formatWeekday, timeUntil } from '@/lib/dates.js';
import { placeLabel } from '@/lib/places.js';
import { formatPay, payPeriod } from '@/lib/salary.js';
import { cn } from '@/lib/cn.js';
import { StageTrack, StatusBadge } from './Status.jsx';

function Timeline({ events }) {
  return (
    <ol>
      {[...events].reverse().map((event, index, all) => (
        <li key={event.at} className="relative flex gap-4 pb-5 last:pb-0">
          {index < all.length - 1 && <span className="absolute top-4 bottom-0 left-[0.4375rem] w-0.5 bg-mist-200" aria-hidden="true" />}
          <span className={cn('relative mt-1.5 size-4 shrink-0 rounded-[4px] ring-4 ring-white', index === 0 ? 'bg-electric-600' : 'bg-mist-300')} aria-hidden="true" />
          <div className="min-w-0">
            <p className="font-semibold text-navy-900">{STATUS[event.status].label}</p>
            <p className="text-[0.9375rem]">{event.note}</p>
            <p className="text-sm text-mist-600">
              {formatShortDate(event.at)}, {formatTime(event.at)}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function ApplicationDetails({ application, onRemoved }) {
  const { withdraw, removeApplication, setNotes } = useActivity();
  const toast = useToast();
  const [asking, setAsking] = useState(false);
  const job = JOB_BY_ID[application.jobId];
  const active = isActive(application);
  const { details, interview } = application;

  const confirm = () => {
    if (active) {
      withdraw(application.id);
      toast({ title: 'Application withdrawn', text: `${job.title} at ${job.companyName}`, tone: 'info' });
    } else {
      removeApplication(application.id);
      onRemoved?.();
      toast({ title: 'Removed from your applications', text: job.title, tone: 'info' });
    }
  };

  return (
    <div className="grid grid-cols-1 gap-7">
      <header>
        <div className="flex items-start gap-4">
          <CompanyLogo slug={job.company} size="lg" />
          <div className="min-w-0 flex-1">
            <h2 className="text-[1.375rem] leading-tight font-bold tracking-[-0.022em] font-stretch-[106%]">{job.title}</h2>
            <p className="mt-1 text-[0.9375rem]">
              <Link to={`/companies/${job.company}`} className="font-semibold text-navy-900 hover:underline">
                {job.companyName}
              </Link>
              , {placeLabel(job)}
            </p>
            <p className="text-[0.9375rem]">
              {formatPay(job)} {payPeriod(job)}
            </p>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <StatusBadge status={application.status} />
          <span className="text-[0.9375rem]">{STATUS[application.status].text}</span>
        </div>
        <StageTrack application={application} labels className="mt-5" />
      </header>

      {interview && application.status === 'interview' && (
        <section className="flex gap-4 rounded-xl bg-electric-50 p-4 text-navy-900">
          <CalendarDays className="mt-0.5 size-6 shrink-0 text-electric-600" aria-hidden="true" />
          <div>
            <p className="font-bold">
              {formatWeekday(interview.at)}, {formatTime(interview.at)}
            </p>
            <p className="text-[0.9375rem]">
              {timeUntil(interview.at)}. {interview.kind}, {interview.minutes} minutes, with {interview.people.charAt(0).toLowerCase() + interview.people.slice(1)}.
            </p>
          </div>
        </section>
      )}

      <section>
        <h3 className="mb-4 font-bold">What has happened</h3>
        <Timeline events={application.timeline} />
      </section>

      <TextArea
        id={`notes-${application.id}`}
        label="Your notes"
        hint="Only you can see these. They save as you type."
        rows={3}
        value={application.notes}
        placeholder="Names, questions to ask, things to follow up on"
        onChange={(event) => setNotes(application.id, event.target.value)}
      />

      <Disclosure title="What you sent" className="rounded-xl border border-mist-200" buttonClassName="px-4 py-3.5">
        <dl className="grid gap-3 px-3 pb-4 text-[0.9375rem]">
          <div className="flex items-center gap-2.5">
            <dt className="sr-only">Resume</dt>
            <dd className="flex min-w-0 items-center gap-2 font-semibold text-navy-900">
              <FileText className="size-4.5 shrink-0 text-electric-600" aria-hidden="true" />
              <span className="truncate">{details.resumeName}</span>
            </dd>
          </div>
          <div>
            <dt className="text-mist-600">Contact</dt>
            <dd className="text-navy-900">
              {details.name}, {details.email}, {details.phone}
            </dd>
          </div>
          <div>
            <dt className="text-mist-600">Could start</dt>
            <dd className="text-navy-900">{startLabel(details.start)}</dd>
          </div>
          <div>
            <dt className="text-mist-600">Cover letter</dt>
            <dd className="whitespace-pre-line text-navy-900">{details.letter.trim() || 'Not included'}</dd>
          </div>
        </dl>
      </Disclosure>

      <div className="flex flex-wrap gap-2.5 border-t border-mist-200 pt-5">
        <Button to={`/jobs/${job.id}`} variant="outline">
          View job
        </Button>
        <Button variant="danger-outline" onClick={() => setAsking(true)}>
          {active ? 'Withdraw application' : 'Remove from list'}
        </Button>
      </div>

      <ConfirmDialog
        open={asking}
        onClose={() => setAsking(false)}
        onConfirm={confirm}
        title={active ? 'Withdraw this application?' : 'Remove this application?'}
        description={
          active
            ? `${job.companyName} will no longer consider you for ${job.title}. You can apply again while the job is open.`
            : 'It disappears from your list, together with your notes. This cannot be undone.'
        }
        confirmLabel={active ? 'Withdraw application' : 'Remove from list'}
      />
    </div>
  );
}
