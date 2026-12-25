import { Link } from 'react-router';
import WindowScene from '@/components/illustration/WindowScene.jsx';
import { CATEGORIES } from '@/data/categories.js';
import { jobsInCategory } from '@/data/jobs/index.js';
import { formatMoney, medianPay } from '@/lib/salary.js';
import { jobsPath } from '@/lib/search.js';
import SectionHeading from './SectionHeading.jsx';

const ITEMS = CATEGORIES.map((category, index) => {
  const jobs = jobsInCategory(category.id);
  return { ...category, variant: index, count: jobs.length, pay: formatMoney(medianPay(jobs)) };
});

export default function Categories() {
  return (
    <section className="shell pt-16 pb-20 lg:pt-20 lg:pb-24">
      <SectionHeading title="Popular job categories" link={{ to: '/jobs', label: 'See all jobs' }}>
        Pay is the middle of all open jobs in each field, for a full year.
      </SectionHeading>
      <ul className="mt-9 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-x-5 lg:grid-cols-6 lg:gap-y-10">
        {ITEMS.map((item) => (
          <li key={item.id}>
            <Link to={jobsPath({ category: [item.id] })} className="group block rounded-xl outline-offset-4">
              <span className="block overflow-hidden rounded-xl ring-1 ring-navy-900/6 transition-[box-shadow] duration-200 group-hover:shadow-[0_0_0_3px_#ffffff,0_0_0_6px_var(--color-electric-600)]">
                <WindowScene category={item.id} variant={item.variant} />
              </span>
              <span className="mt-3 block leading-snug font-bold tracking-[-0.01em] text-navy-900 transition-colors group-hover:text-electric-600">{item.name}</span>
              <span className="block text-[0.9375rem] text-mist-600">
                {item.count} jobs, around {item.pay}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
