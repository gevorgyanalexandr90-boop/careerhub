import JobCard from '@/components/jobs/JobCard.jsx';
import LeadJobCard from '@/components/jobs/LeadJobCard.jsx';
import { FEATURED_JOBS, JOB_BY_ID } from '@/data/jobs/index.js';
import SectionHeading from './SectionHeading.jsx';

const LEAD = JOB_BY_ID['senior-product-designer-heliotide'] ?? FEATURED_JOBS[0];
const OTHERS = FEATURED_JOBS.filter((job) => job !== LEAD).slice(0, 5);

export default function FeaturedJobs() {
  return (
    <section className="bg-mist-100 py-16 lg:py-24">
      <div className="shell">
        <SectionHeading title="Featured jobs" link={{ to: '/jobs', label: 'See all jobs' }}>
          Picked for clear descriptions and fair pay ranges.
        </SectionHeading>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          <LeadJobCard job={LEAD} className="sm:col-span-2 lg:row-span-2" />
          {OTHERS.map((job, index) => (
            <JobCard key={job.id} job={job} className={index === 4 && 'max-lg:hidden'} />
          ))}
        </div>
      </div>
    </section>
  );
}
