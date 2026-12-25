import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { Check, FilePenLine } from 'lucide-react';
import CompanyLogo from '@/components/brand/CompanyLogo.jsx';
import WindowScene from '@/components/illustration/WindowScene.jsx';
import Button from '@/components/ui/Button.jsx';
import { TextArea, TextField } from '@/components/ui/Field.jsx';
import Modal from '@/components/ui/Modal.jsx';
import Select from '@/components/ui/Select.jsx';
import TextLink from '@/components/ui/TextLink.jsx';
import { useActivity } from '@/context/ActivityContext.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import { useToast } from '@/context/ToastContext.jsx';
import { useDraft } from '@/hooks/useDraft.js';
import { START_OPTIONS, startLabel } from '@/lib/applications.js';
import { placeLabel } from '@/lib/places.js';
import { sharedSkills } from '@/lib/search.js';
import { focusFirstError, isEmail, isPhone } from '@/lib/validation.js';
import { cn } from '@/lib/cn.js';
import { formatPay, payPeriod } from '@/lib/salary.js';
import ResumePicker from './ResumePicker.jsx';

const STEPS = ['Your details', 'Resume and letter', 'Check and send'];

function draftLetter(job, user) {
  const shared = sharedSkills(job, user?.skills ?? []);
  const strengths = (shared.length ? shared : job.skills).slice(0, 2).join(' and ');
  const name = user?.name ? `\n\n${user.name}` : '';
  return `Hello ${job.companyName} team,\n\nI would like to join you as ${/^[AEIOU]/.test(job.title) ? 'an' : 'a'} ${job.title}. What caught my eye was [one detail from the listing].\n\nYou are looking for ${strengths}. In my last role I [one short story with an outcome].\n\nIn my first month I would like to [what you would look at first].${name}`;
}

function StepBar({ step }) {
  return (
    <ol className="mb-6 grid grid-cols-3 gap-2">
      {STEPS.map((label, index) => (
        <li key={label} aria-current={index === step ? 'step' : undefined}>
          <span className="block h-1.5 overflow-hidden rounded-full bg-mist-200">
            <span className={cn('block h-full origin-left rounded-full bg-electric-600 transition-transform duration-300 ease-soft', index <= step ? 'scale-x-100' : 'scale-x-0')} />
          </span>
          <span className={cn('mt-2 block text-sm leading-tight font-semibold', index === step ? 'text-navy-900' : 'text-mist-500')}>{label}</span>
        </li>
      ))}
    </ol>
  );
}

function Choice({ name, value, current, onChange, children }) {
  return (
    <label
      className={cn(
        'flex h-12 flex-1 cursor-pointer items-center justify-center rounded-[0.625rem] border text-base font-semibold transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-electric-500',
        current === value ? 'border-electric-600 bg-electric-50 text-electric-700' : 'border-mist-300 text-navy-900 hover:border-mist-400',
      )}
    >
      <input type="radio" name={name} value={value} checked={current === value} onChange={() => onChange(value)} className="sr-only" />
      {children}
    </label>
  );
}

function ReviewGroup({ title, onEdit, rows }) {
  return (
    <section className="rounded-xl border border-mist-200 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-semibold">{title}</h3>
        <TextLink onClick={onEdit} aria-label={`Edit ${title.toLowerCase()}`}>
          Edit
        </TextLink>
      </div>
      <dl className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-[8.5rem_1fr]">
        {rows.map(([term, value]) => (
          <div key={term} className="contents">
            <dt className="text-[0.9375rem] text-mist-600 max-sm:-mb-2">{term}</dt>
            <dd className="text-[0.9375rem] break-words whitespace-pre-line text-navy-900">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Success({ job, application, close }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [lit, setLit] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLit(true), 350);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center pt-10 pb-4 text-center">
      <div className="w-44 overflow-hidden rounded-2xl">
        <WindowScene category={job.category} variant={2} lit={lit} />
      </div>
      <p className="mt-6 text-2xl font-bold tracking-[-0.02em] text-navy-900 font-stretch-[108%]">Application sent</p>
      <p className="mt-2 max-w-sm">
        {job.companyName} has your application for {job.title}. Every change will show up on your applications page.
      </p>
      <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        {user ? (
          <Button onClick={() => close(() => navigate(`/applications?open=${application.id}`))} data-autofocus>
            Track application
          </Button>
        ) : (
          <Button onClick={() => close(() => navigate('/register', { state: { from: '/applications' } }))} data-autofocus>
            Create an account to track it
          </Button>
        )}
        <Button variant="outline" onClick={() => close()}>
          Keep looking
        </Button>
      </div>
    </div>
  );
}

export default function ApplyModal({ job, onClose }) {
  const { user } = useAuth();
  const { submitApplication } = useActivity();
  const toast = useToast();
  const formRef = useRef(null);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [application, setApplication] = useState(null);
  const [touched, setTouched] = useState(false);

  const draft = useDraft(`apply:${job.id}`, {
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
    location: user?.location ?? '',
    resume: user?.resume ?? null,
    letter: '',
    start: 'two-weeks',
    authorized: '',
  });
  const { values } = draft;

  const set = (changes) => {
    setTouched(true);
    draft.update(changes);
    setErrors((current) => Object.fromEntries(Object.entries(current).filter(([field]) => !(field in changes))));
  };

  const check = (index) => {
    const found = {};
    if (index === 0) {
      if (!values.name.trim()) found.name = 'Enter your full name.';
      if (!isEmail(values.email)) found.email = 'Enter an email address like name@example.com.';
      if (!isPhone(values.phone)) found.phone = 'Enter a phone number with at least 7 digits.';
    }
    if (index === 1) {
      if (!values.resume) found.resume = 'Add your resume to continue.';
      if (!values.authorized) found.authorized = 'Choose yes or no.';
      if (/\[[^\]]+\]/.test(values.letter)) found.letter = 'Replace the parts in [brackets] with your own words.';
    }
    setErrors(found);
    if (Object.keys(found).length > 0) {
      focusFirstError(formRef.current);
      return false;
    }
    return true;
  };

  const goTo = (index) => {
    setStep(index);
    formRef.current?.parentElement?.scrollTo({ top: 0 });
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (step < 2) {
      if (check(step)) goTo(step + 1);
      return;
    }
    setSending(true);
    setTimeout(() => {
      const { resume, ...details } = values;
      setApplication(submitApplication(job, { ...details, resumeName: resume.name }));
      draft.clear();
      setSending(false);
    }, 900);
  };

  const onDialogClose = () => {
    if (!application && touched) {
      toast({ title: 'Your draft is saved', text: `Open ${job.title} again to finish it.`, tone: 'info' });
    }
    onClose();
  };

  return (
    <Modal
      open
      onClose={onDialogClose}
      title={application ? 'Application sent' : 'Apply Now'}
      hideTitle={Boolean(application)}
      footer={
        application
          ? null
          : (close) => (
              <div className="flex items-center justify-between gap-3">
                {step === 0 ? (
                  <Button variant="ghost" onClick={() => close()}>
                    Cancel
                  </Button>
                ) : (
                  <Button variant="ghost" onClick={() => goTo(step - 1)}>
                    Back
                  </Button>
                )}
                <Button type="submit" form="apply-form" loading={sending}>
                  {sending ? 'Sending' : step === 2 ? 'Send application' : 'Continue'}
                </Button>
              </div>
            )
      }
    >
      {(close) =>
        application ? (
          <Success job={job} application={application} close={close} />
        ) : (
          <form ref={formRef} id="apply-form" onSubmit={onSubmit} noValidate>
            <div className="mb-6 flex items-center gap-3.5 rounded-xl bg-mist-100 p-3.5">
              <CompanyLogo slug={job.company} />
              <div className="min-w-0">
                <p className="truncate font-bold text-navy-900">{job.title}</p>
                <p className="truncate text-[0.9375rem] text-mist-600">
                  {job.companyName}, {placeLabel(job)}
                </p>
              </div>
            </div>

            <StepBar step={step} />

            {step === 0 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField id="apply-name" label="Full name" autoComplete="name" value={values.name} error={errors.name} onChange={(event) => set({ name: event.target.value })} className="sm:col-span-2" data-autofocus />
                <TextField id="apply-email" label="Email" type="email" autoComplete="email" value={values.email} error={errors.email} onChange={(event) => set({ email: event.target.value })} />
                <TextField id="apply-phone" label="Phone" type="tel" autoComplete="tel" value={values.phone} error={errors.phone} onChange={(event) => set({ phone: event.target.value })} />
                <TextField id="apply-location" label="Where you live" optional autoComplete="address-level2" placeholder="City and state or country" value={values.location} onChange={(event) => set({ location: event.target.value })} className="sm:col-span-2" />
                {!user && (
                  <p className="text-[0.9375rem] text-mist-600 sm:col-span-2">
                    You can apply without an account. Creating one afterward lets you follow the application.
                  </p>
                )}
              </div>
            )}

            {step === 1 && (
              <div className="grid gap-6">
                <ResumePicker value={values.resume} onChange={(resume) => set({ resume })} error={errors.resume} />
                <div>
                  <TextArea id="apply-letter" label="Cover letter" optional rows={8} value={values.letter} error={errors.letter} onChange={(event) => set({ letter: event.target.value })} placeholder="Three short paragraphs are plenty." />
                  {!values.letter && (
                    <button type="button" onClick={() => set({ letter: draftLetter(job, user) })} className="mt-2 inline-flex h-11 items-center gap-2 rounded-lg px-2 text-[0.9375rem] font-semibold text-electric-600 hover:bg-electric-50">
                      <FilePenLine className="size-4.5" aria-hidden="true" />
                      Start from an outline
                    </button>
                  )}
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Select id="apply-start" label="When could you start?" value={values.start} options={START_OPTIONS} onChange={(start) => set({ start })} />
                  <fieldset aria-describedby={errors.authorized ? 'apply-authorized-note' : undefined}>
                    <legend className="mb-1.5 text-[0.9375rem] font-semibold text-navy-900">Allowed to work there today?</legend>
                    <div className="flex gap-2.5">
                      <Choice name="apply-authorized" value="yes" current={values.authorized} onChange={(authorized) => set({ authorized })}>
                        Yes
                      </Choice>
                      <Choice name="apply-authorized" value="no" current={values.authorized} onChange={(authorized) => set({ authorized })}>
                        No
                      </Choice>
                    </div>
                    {errors.authorized && (
                      <p id="apply-authorized-note" className="mt-1.5 text-sm text-bad-600">
                        {errors.authorized}
                      </p>
                    )}
                  </fieldset>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="grid gap-4">
                <ReviewGroup
                  title="Your details"
                  onEdit={() => goTo(0)}
                  rows={[
                    ['Name', values.name],
                    ['Email', values.email],
                    ['Phone', values.phone],
                    ...(values.location ? [['Lives in', values.location]] : []),
                  ]}
                />
                <ReviewGroup
                  title="Resume and letter"
                  onEdit={() => goTo(1)}
                  rows={[
                    ['Resume', values.resume?.name],
                    ['Cover letter', values.letter.trim() || 'Not included'],
                    ['Can start', startLabel(values.start)],
                    ['Allowed to work', values.authorized === 'yes' ? 'Yes' : 'No'],
                  ]}
                />
                <p className="flex items-start gap-2.5 text-[0.9375rem]">
                  <Check className="mt-0.5 size-5 shrink-0 text-good-600" aria-hidden="true" />
                  <span>
                    The listing pays {formatPay(job)} {payPeriod(job)}. {job.companyName} will see everything on this page.
                  </span>
                </p>
              </div>
            )}
          </form>
        )
      }
    </Modal>
  );
}
