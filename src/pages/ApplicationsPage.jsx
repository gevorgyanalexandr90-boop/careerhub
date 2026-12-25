import ApplicationDetails from '@/components/account/ApplicationDetails.jsx';
import { StageTrack, StatusBadge } from '@/components/account/Status.jsx';
import CompanyLogo from '@/components/brand/CompanyLogo.jsx';
import Button from '@/components/ui/Button.jsx';
import EmptyState from '@/components/ui/EmptyState.jsx';
import Modal from '@/components/ui/Modal.jsx';
import Tabs from '@/components/ui/Tabs.jsx';
import { useActivity } from '@/context/ActivityContext.jsx';
import { JOB_BY_ID } from '@/data/jobs/index.js';
import { useDocumentTitle } from '@/hooks/useDocumentTitle.js';
import { useQueryParams } from '@/hooks/useQueryParams.js';
import { useMediaQuery } from '@/hooks/useMediaQuery.js';
import { isActive, STAGES } from '@/lib/applications.js';
import { timeAgo } from '@/lib/dates.js';
import { cn } from '@/lib/cn.js';

const matches = (application, tab) => {
  if (tab === 'all') return true;
  if (tab === 'ended') return !isActive(application);
  return application.status === tab;
};

export default function ApplicationsPage() {
  useDocumentTitle('My applications');
  const { applications: stored } = useActivity();
  const applications = stored.filter((application) => JOB_BY_ID[application.jobId]);
  const [params, setParams] = useQueryParams();
  const split = useMediaQuery('(width >= 64rem)');

  const tabs = [
    { id: 'all', label: 'All' },
    ...STAGES.map((stage) => ({ id: stage.id, label: stage.label })),
    { id: 'ended', label: 'Ended' },
  ].map((tab) => ({ ...tab, count: applications.filter((application) => matches(application, tab.id)).length }));

  const tab = tabs.some((item) => item.id === params.get('stage')) ? params.get('stage') : 'all';
  const list = applications.filter((application) => matches(application, tab));
  const opened = list.find((application) => application.id === params.get('open')) ?? (split ? list[0] : undefined);

  const go = (changes) => {
    const next = { stage: tab === 'all' ? '' : tab, open: params.get('open') ?? '', ...changes };
    setParams(Object.fromEntries(Object.entries(next).filter(([, value]) => value)), { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <h1 className="type-page">My applications</h1>
      <p className="mt-2 text-lg text-mist-600">Where each one stands, what happened so far and your own notes.</p>

      {applications.length === 0 ? (
        <EmptyState scene="support" variant={5} title="No applications yet" className="mt-7" actions={<Button to="/jobs">Find jobs</Button>}>
          Press Apply Now on a job you like. It takes a few minutes, and the application then appears here.
        </EmptyState>
      ) : (
        <>
          <Tabs tabs={tabs} value={tab} onChange={(stage) => go({ stage: stage === 'all' ? '' : stage, open: '' })} label="Status" panelId="applications" className="mt-6 w-fit max-w-full bg-mist-200" />
          <div id="applications" role="tabpanel" aria-labelledby={`applications-tab-${tab}`} className="mt-5 grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            {list.length === 0 ? (
              <p className="rounded-2xl border border-mist-200 bg-white p-6 lg:col-span-2">No applications at this step right now.</p>
            ) : (
              <ul className="grid grid-cols-1 gap-3">
                {list.map((application) => {
                  const job = JOB_BY_ID[application.jobId];
                  const selected = split && application === opened;
                  return (
                    <li key={application.id}>
                      <button
                        type="button"
                        aria-current={selected || undefined}
                        onClick={() => {
                          go({ open: application.id });
                          if (split && window.scrollY > 240) window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={cn(
                          'flex w-full gap-4 rounded-2xl border bg-white p-4 text-left shadow-card transition-[border-color,box-shadow] duration-150 sm:p-5',
                          selected ? 'border-electric-600 ring-1 ring-electric-600' : 'border-mist-200 hover:border-electric-300 hover:shadow-lift',
                        )}
                      >
                        <CompanyLogo slug={job.company} />
                        <span className="min-w-0 flex-1">
                          <span className="block leading-snug font-bold tracking-[-0.012em] text-navy-900">{job.title}</span>
                          <span className="mt-0.5 block text-[0.9375rem] text-mist-600">
                            {job.companyName}, sent {timeAgo(application.appliedAt).toLowerCase()}
                          </span>
                          <span className="mt-3.5 flex items-center justify-between gap-3">
                            <StageTrack application={application} />
                            <StatusBadge status={application.status} />
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            {split && opened && (
              <div key={opened.id} className="animate-fade-in rounded-2xl border border-mist-200 bg-white p-6 shadow-card">
                <ApplicationDetails application={opened} onRemoved={() => go({ open: '' })} />
              </div>
            )}
          </div>

          {!split && (
            <Modal open={Boolean(opened)} onClose={() => go({ open: '' })} title="Application" size="lg">
              {(close) => opened && <ApplicationDetails application={opened} onRemoved={() => close()} />}
            </Modal>
          )}
        </>
      )}
    </>
  );
}
