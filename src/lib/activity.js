import { readStore, removeStore, writeStore } from './storage.js';

/** Everything a visitor does on the site, stored per account (or as a guest). */
export const EMPTY_ACTIVITY = {
  saved: [], // [{ id, at }]
  applications: [],
  following: [],
  searches: [], // [{ id, name, query, at }]
  viewed: [],
};

export const activityKey = (userId) => `activity:${userId ?? 'guest'}`;

const byId = (first, second) => {
  const ids = new Set(first.map((item) => item.id));
  return [...first, ...second.filter((item) => !ids.has(item.id))];
};

/** Moves what someone did before signing in to their account. */
export function adoptGuestActivity(userId) {
  const guest = readStore(activityKey(null), EMPTY_ACTIVITY);
  const own = { ...EMPTY_ACTIVITY, ...readStore(activityKey(userId), EMPTY_ACTIVITY) };
  const appliedJobs = new Set(own.applications.map((application) => application.jobId));

  writeStore(activityKey(userId), {
    saved: byId(guest.saved, own.saved),
    applications: [...guest.applications.filter((application) => !appliedJobs.has(application.jobId)), ...own.applications],
    following: [...new Set([...guest.following, ...own.following])],
    searches: byId(guest.searches, own.searches),
    viewed: [...new Set([...guest.viewed, ...own.viewed])].slice(0, 12),
  });
  removeStore(activityKey(null));
}
