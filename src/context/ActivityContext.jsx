/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useMemo } from 'react';
import { useStoredState } from '@/hooks/useStoredState.js';
import { activityKey, EMPTY_ACTIVITY } from '@/lib/activity.js';
import { useAuth } from './AuthContext.jsx';
import { useToast } from './ToastContext.jsx';

const ActivityContext = createContext(null);

const createId = (prefix) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

/** Saved jobs, applications, followed companies and saved searches. */
export function ActivityProvider({ children }) {
  const { userId } = useAuth();
  const toast = useToast();
  const [stored, setActivity] = useStoredState(activityKey(userId), EMPTY_ACTIVITY);
  const activity = useMemo(() => ({ ...EMPTY_ACTIVITY, ...stored }), [stored]);

  const patch = useCallback(
    (change) => setActivity((current) => ({ ...EMPTY_ACTIVITY, ...current, ...change({ ...EMPTY_ACTIVITY, ...current }) })),
    [setActivity],
  );

  const savedIds = useMemo(() => new Set(activity.saved.map((entry) => entry.id)), [activity.saved]);

  const toggleSave = useCallback(
    (job) => {
      const entry = activity.saved.find((item) => item.id === job.id);
      if (entry) {
        patch(({ saved }) => ({ saved: saved.filter((item) => item.id !== job.id) }));
        toast({
          title: 'Removed from saved jobs',
          text: job.title,
          tone: 'info',
          action: {
            label: 'Undo',
            onClick: () => patch(({ saved }) => ({ saved: [entry, ...saved.filter((item) => item.id !== job.id)] })),
          },
        });
      } else {
        patch(({ saved }) => ({ saved: [{ id: job.id, at: new Date().toISOString() }, ...saved.filter((item) => item.id !== job.id)] }));
        toast({ title: 'Job saved', text: `${job.title} at ${job.companyName}` });
      }
    },
    [activity.saved, patch, toast],
  );

  const applicationFor = useCallback(
    (jobId) => activity.applications.find((application) => application.jobId === jobId && application.status !== 'withdrawn'),
    [activity.applications],
  );

  const submitApplication = useCallback(
    (job, details) => {
      const now = new Date().toISOString();
      const application = {
        id: createId('app'),
        jobId: job.id,
        status: 'submitted',
        appliedAt: now,
        details,
        timeline: [{ status: 'submitted', at: now, note: 'Application sent' }],
        notes: '',
      };
      patch(({ applications }) => ({
        applications: [application, ...applications.filter((item) => item.jobId !== job.id)],
      }));
      return application;
    },
    [patch],
  );

  const changeApplication = useCallback(
    (id, change) =>
      patch(({ applications }) => ({
        applications: applications.map((application) => (application.id === id ? { ...application, ...change(application) } : application)),
      })),
    [patch],
  );

  const withdraw = useCallback(
    (id) =>
      changeApplication(id, (application) => ({
        status: 'withdrawn',
        timeline: [...application.timeline, { status: 'withdrawn', at: new Date().toISOString(), note: 'You withdrew this application' }],
      })),
    [changeApplication],
  );

  const removeApplication = useCallback(
    (id) => patch(({ applications }) => ({ applications: applications.filter((application) => application.id !== id) })),
    [patch],
  );

  const setNotes = useCallback((id, notes) => changeApplication(id, () => ({ notes })), [changeApplication]);

  const toggleFollow = useCallback(
    (company) => {
      const isFollowing = activity.following.includes(company.slug);
      patch(({ following }) => ({
        following: isFollowing ? following.filter((slug) => slug !== company.slug) : [company.slug, ...following],
      }));
      toast(
        isFollowing
          ? { title: `You no longer follow ${company.name}`, tone: 'info' }
          : { title: `You follow ${company.name}`, text: 'Their new jobs show up on your dashboard.' },
      );
    },
    [activity.following, patch, toast],
  );

  const saveSearch = useCallback(
    (name, query) =>
      patch(({ searches }) => ({
        searches: [{ id: createId('search'), name, query, at: new Date().toISOString() }, ...searches.filter((search) => search.query !== query)],
      })),
    [patch],
  );

  const removeSearch = useCallback(
    (id) => patch(({ searches }) => ({ searches: searches.filter((search) => search.id !== id) })),
    [patch],
  );

  const markViewed = useCallback(
    (jobId) => patch(({ viewed }) => ({ viewed: [jobId, ...viewed.filter((id) => id !== jobId)].slice(0, 12) })),
    [patch],
  );

  const value = useMemo(
    () => ({
      ...activity,
      savedIds,
      toggleSave,
      applicationFor,
      submitApplication,
      withdraw,
      removeApplication,
      setNotes,
      toggleFollow,
      saveSearch,
      removeSearch,
      markViewed,
    }),
    [activity, savedIds, toggleSave, applicationFor, submitApplication, withdraw, removeApplication, setNotes, toggleFollow, saveSearch, removeSearch, markViewed],
  );

  return <ActivityContext value={value}>{children}</ActivityContext>;
}

export const useActivity = () => useContext(ActivityContext);
