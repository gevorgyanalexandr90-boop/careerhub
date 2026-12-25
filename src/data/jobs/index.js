import { COMPANY_BY_SLUG } from '../companies.js';
import { CATEGORY_BY_ID } from '../categories.js';
import { yearlyPay } from '@/lib/salary.js';
import { daysFromToday } from '@/lib/dates.js';
import { slugify } from '@/lib/slugify.js';
import { engineeringJobs } from './engineering.js';
import { designJobs } from './design.js';
import { productJobs } from './product.js';
import { dataJobs } from './data.js';
import { marketingJobs } from './marketing.js';
import { salesJobs } from './sales.js';
import { financeJobs } from './finance.js';
import { healthcareJobs } from './healthcare.js';
import { operationsJobs } from './operations.js';
import { peopleJobs } from './people.js';
import { educationJobs } from './education.js';
import { supportJobs } from './support.js';

const BY_CATEGORY = {
  engineering: engineeringJobs,
  design: designJobs,
  product: productJobs,
  data: dataJobs,
  marketing: marketingJobs,
  sales: salesJobs,
  finance: financeJobs,
  healthcare: healthcareJobs,
  operations: operationsJobs,
  people: peopleJobs,
  education: educationJobs,
  support: supportJobs,
};

const LISTING_DAYS = 45;

// Dates are stored as "days ago" so the sample listings always look current.
function complete(job, category) {
  const company = COMPANY_BY_SLUG[job.company];
  return {
    ...job,
    id: `${slugify(job.title)}-${job.company}`,
    companyName: company.name,
    category,
    categoryName: CATEGORY_BY_ID[category].name,
    remote: job.workplace === 'Remote',
    yearly: yearlyPay(job.pay, job.per),
    postedAt: daysFromToday(-job.daysAgo),
    closesAt: daysFromToday(LISTING_DAYS - job.daysAgo),
    featured: Boolean(job.featured),
  };
}

export const JOBS = Object.entries(BY_CATEGORY)
  .flatMap(([category, jobs]) => jobs.map((job) => complete(job, category)))
  .sort((a, b) => a.daysAgo - b.daysAgo || b.applicants - a.applicants);

export const JOB_BY_ID = Object.fromEntries(JOBS.map((job) => [job.id, job]));

export const FEATURED_JOBS = JOBS.filter((job) => job.featured);

export const LOCATIONS = [...new Set(JOBS.map((job) => job.location))].sort((a, b) => {
  const remoteFirst = Number(b.startsWith('Remote')) - Number(a.startsWith('Remote'));
  return remoteFirst || a.localeCompare(b);
});

export const jobsForCompany = (slug) => JOBS.filter((job) => job.company === slug);

export const jobsInCategory = (id) => JOBS.filter((job) => job.category === id);
