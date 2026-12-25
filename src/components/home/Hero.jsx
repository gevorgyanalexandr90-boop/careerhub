import { useDeferredValue, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import JobBuilding from '@/components/illustration/JobBuilding.jsx';
import SearchBar from '@/components/jobs/SearchBar.jsx';
import { JOBS, LOCATIONS } from '@/data/jobs/index.js';
import { STATS } from '@/data/stats.js';
import { EMPTY_FILTERS, filterJobs, jobsPath, sortJobs } from '@/lib/search.js';

const NEW_THIS_WEEK = new Set(JOBS.filter((job) => job.daysAgo <= 7).map((job) => job.id));

const POPULAR = [
  { label: 'Product designer', filters: { q: 'product designer' } },
  { label: 'Remote', filters: { type: ['Remote'] } },
  { label: 'Internships', filters: { type: ['Internship'] } },
  { label: 'Nursing', filters: { q: 'nurse' } },
];

const plural = (count) => (count === 1 ? '1 job matches' : `${count} jobs match`);

export default function Hero() {
  const navigate = useNavigate();
  const [search, setSearch] = useState({ q: '', location: '', category: '' });
  const deferred = useDeferredValue(search);
  const searchRef = useRef(null);

  const searching = Boolean(deferred.q.trim() || deferred.location.trim() || deferred.category);

  const lit = useMemo(() => {
    if (!searching) return NEW_THIS_WEEK;
    const matches = filterJobs(JOBS, {
      ...EMPTY_FILTERS,
      q: deferred.q,
      location: deferred.location.trim() ? [deferred.location.trim()] : [],
      category: deferred.category ? [deferred.category] : [],
    });
    // Best match first: the picture shows them in this order.
    return new Set(sortJobs(matches, 'relevance', { q: deferred.q }).map((job) => job.id));
  }, [searching, deferred]);

  const message = searching
    ? lit.size > 0
      ? `Lights on: ${plural(lit.size)} your search`
      : 'No open job matches this search'
    : `Lights on: ${lit.size} jobs posted this week`;

  const submit = () => {
    const text = search.location.trim().toLowerCase();
    const places = text ? LOCATIONS.filter((place) => place.toLowerCase().includes(text)) : [];
    navigate(
      jobsPath({
        q: search.q,
        location: places.length ? places : text ? [search.location.trim()] : [],
        category: search.category ? [search.category] : [],
      }),
    );
  };

  return (
    <section className="relative border-electric-200 bg-white lg:border-b-[10px]">
      <div className="pointer-events-none relative z-10 shell pt-8 pb-6 *:pointer-events-auto sm:pt-14 sm:pb-8 lg:flex lg:min-h-160 lg:flex-col lg:pt-20 lg:pb-14 xl:min-h-168 xl:pt-28">
        <div className="lg:max-w-[48%] xl:max-w-[46%]">
          <h1 className="type-hero">Find Your Dream Job Today</h1>
          <p className="mt-4 max-w-lg text-[1.0625rem] leading-relaxed text-mist-700 sm:mt-5 sm:text-lg">
            Open jobs from {STATS.companies} hiring companies, with the pay shown on every listing. Save the ones you like and follow each
            application to an answer.
          </p>
        </div>
        <div className="mt-6 sm:mt-8 lg:mt-auto lg:pt-12">
          <div ref={searchRef} className="min-[90rem]:max-w-[56rem]">
            <SearchBar values={search} onChange={(change) => setSearch((current) => ({ ...current, ...change }))} onSubmit={submit} />
          </div>
          <div className="scroll-row -mx-4.5 mt-4 flex items-center gap-2 px-4.5 text-[0.9375rem] whitespace-nowrap sm:mx-0 sm:flex-wrap sm:px-0 lg:max-w-[44%] xl:max-w-[46%]">
            <span className="mr-1 text-mist-600">Popular:</span>
            {POPULAR.map((item) => (
              <Link
                key={item.label}
                to={jobsPath(item.filters)}
                className="shrink-0 rounded-full border border-mist-300 bg-white px-3 py-1 font-medium text-navy-900 transition-colors hover:border-electric-500 hover:text-electric-600 pointer-coarse:py-2"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <JobBuilding
        lit={lit}
        searching={searching}
        message={message}
        frontRef={searchRef}
        className="relative h-108 sm:h-112 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[calc(49%+6.5rem)]"
        cardClassName="inset-x-4.5 bottom-4.5 sm:inset-x-auto sm:right-8 sm:bottom-8 sm:w-88 lg:right-10 lg:bottom-62 min-[90rem]:bottom-14"
      />
    </section>
  );
}
