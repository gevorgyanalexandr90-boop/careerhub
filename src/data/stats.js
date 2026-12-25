import { COMPANIES } from './companies.js';
import { JOBS, LOCATIONS } from './jobs/index.js';

// Every figure on the site is counted from the listings, so nothing can drift apart.
export const STATS = {
  jobs: JOBS.length,
  newThisWeek: JOBS.filter((job) => job.daysAgo <= 7).length,
  remote: JOBS.filter((job) => job.remote).length,
  companies: COMPANIES.length,
  cities: LOCATIONS.filter((place) => !place.startsWith('Remote')).length,
  seekers: JOBS.reduce((sum, job) => sum + job.applicants, 0),
  seekersPerJob: Math.round(JOBS.reduce((sum, job) => sum + job.applicants, 0) / JOBS.length),
};
