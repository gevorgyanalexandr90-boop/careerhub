import { useCallback, useMemo } from 'react';
import { Search } from 'lucide-react';
import CompanyCard from '@/components/companies/CompanyCard.jsx';
import Button from '@/components/ui/Button.jsx';
import EmptyState from '@/components/ui/EmptyState.jsx';
import { TextField } from '@/components/ui/Field.jsx';
import Select from '@/components/ui/Select.jsx';
import { COMPANIES, SECTORS } from '@/data/companies.js';
import { jobsForCompany } from '@/data/jobs/index.js';
import { STATS } from '@/data/stats.js';
import { useDocumentTitle } from '@/hooks/useDocumentTitle.js';
import { useQueryParams } from '@/hooks/useQueryParams.js';
import { useQueryText } from '@/hooks/useQueryText.js';
import { cn } from '@/lib/cn.js';

const SORTS = [
  { value: 'jobs', label: 'Most open jobs' },
  { value: 'name', label: 'A to Z' },
  { value: 'size', label: 'Largest first' },
];

const people = (company) => Number(company.size.split(' ')[0].replace(',', ''));

const ORDER = {
  jobs: (a, b) => jobsForCompany(b.slug).length - jobsForCompany(a.slug).length || a.name.localeCompare(b.name),
  name: (a, b) => a.name.localeCompare(b.name),
  size: (a, b) => people(b) - people(a) || a.name.localeCompare(b.name),
};

function Chip({ active, children, ...props }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        'h-10 shrink-0 rounded-full border px-4 text-[0.9375rem] font-semibold whitespace-nowrap transition-colors pointer-coarse:h-11',
        active ? 'border-navy-900 bg-navy-900 text-white' : 'border-mist-300 bg-white text-navy-900 hover:border-navy-300',
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export default function CompaniesPage() {
  useDocumentTitle('Companies');
  const [params, setParams] = useQueryParams();
  const q = params.get('q') ?? '';
  const sector = SECTORS.includes(params.get('sector')) ? params.get('sector') : '';
  const sort = ORDER[params.get('sort')] ? params.get('sort') : 'jobs';

  const update = useCallback(
    (changes) => {
      const next = { q, sector, sort, ...changes };
      if (next.sort === 'jobs') next.sort = '';
      setParams(Object.fromEntries(Object.entries(next).filter(([, value]) => value)), { replace: true, preventScrollReset: true });
    },
    [q, sector, sort, setParams],
  );
  const commitText = useCallback((value) => update({ q: value }), [update]);
  const [text, setText] = useQueryText(q, commitText);

  const companies = useMemo(() => {
    const needle = text.trim().toLowerCase();
    return COMPANIES.filter((company) => !sector || company.sector === sector)
      .filter((company) => !needle || [company.name, company.industry, company.tagline, ...company.offices].join(' ').toLowerCase().includes(needle))
      .sort(ORDER[sort]);
  }, [text, sector, sort]);

  return (
    <>
      <section className="border-b border-mist-200 bg-mist-100">
        <div className="shell pt-9 pb-6 sm:pt-12">
          <h1 className="type-page">Companies</h1>
          <p className="mt-3 max-w-xl text-lg text-mist-600">
            {STATS.companies} employers with {STATS.jobs} open jobs. See how they work and how they hire before you apply.
          </p>
          <div className="mt-6 flex max-w-3xl gap-2.5">
            <TextField id="company-search" type="search" icon={Search} aria-label="Search companies" placeholder="Name, industry or city" value={text} onChange={(event) => setText(event.target.value)} className="min-w-0 flex-1" />
          </div>
          <div className="scroll-row -mx-4.5 mt-5 flex gap-2 px-4.5 pb-1 lg:mx-0 lg:flex-wrap lg:px-0" role="group" aria-label="Industry">
            <Chip active={!sector} onClick={() => update({ sector: '' })}>
              All
            </Chip>
            {SECTORS.map((name) => (
              <Chip key={name} active={sector === name} onClick={() => update({ sector: sector === name ? '' : name })}>
                {name}
              </Chip>
            ))}
          </div>
        </div>
      </section>

      <section className="shell pt-7 pb-20">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold tracking-[-0.015em]" aria-live="polite">
            {companies.length} {companies.length === 1 ? 'company' : 'companies'}
          </h2>
          <Select id="company-sort" label="Sort by" variant="compact" align="right" value={sort} options={SORTS} onChange={(value) => update({ sort: value })} />
        </div>
        {companies.length > 0 ? (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {companies.map((company) => (
              <li key={company.slug} className="flex animate-fade-in">
                <CompanyCard company={company} className="w-full" />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState scene="people" variant={4} title="No company matches" actions={<Button onClick={() => update({ q: '', sector: '' })}>Show all companies</Button>}>
            Try part of the name, or a city such as Denver.
          </EmptyState>
        )}
      </section>
    </>
  );
}
