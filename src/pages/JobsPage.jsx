import { useCallback, useDeferredValue, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { BellRing, Search, SlidersHorizontal } from 'lucide-react';
import ActiveFilters from '@/components/jobs/ActiveFilters.jsx';
import FilterPanel from '@/components/jobs/FilterPanel.jsx';
import JobListItem from '@/components/jobs/JobListItem.jsx';
import NoResults from '@/components/jobs/NoResults.jsx';
import Button from '@/components/ui/Button.jsx';
import Combobox from '@/components/ui/Combobox.jsx';
import Modal from '@/components/ui/Modal.jsx';
import Pagination from '@/components/ui/Pagination.jsx';
import Select from '@/components/ui/Select.jsx';
import TextLink from '@/components/ui/TextLink.jsx';
import { useActivity } from '@/context/ActivityContext.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import { useToast } from '@/context/ToastContext.jsx';
import { JOBS } from '@/data/jobs/index.js';
import { useDocumentTitle } from '@/hooks/useDocumentTitle.js';
import { PAGE_SIZE, SORT_OPTIONS, useJobSearch } from '@/hooks/useJobSearch.js';
import { useQueryText } from '@/hooks/useQueryText.js';
import { describeSearch } from '@/lib/describeSearch.js';
import { countActive, filtersToParams, hasFilters, suggestKeywords } from '@/lib/search.js';

const NO_SKILLS = [];
const plural = (count) => `${count} ${count === 1 ? 'job' : 'jobs'}`;

export default function JobsPage() {
  useDocumentTitle('Find jobs');
  const { user } = useAuth();
  const { searches, saveSearch } = useActivity();
  const toast = useToast();
  const navigate = useNavigate();
  const search = useJobSearch(user?.skills ?? NO_SKILLS);
  const { filters, setFilters, results, page } = search;
  const [sheetOpen, setSheetOpen] = useState(false);

  const commitText = useCallback((q) => setFilters({ q }), [setFilters]);
  const [text, setText] = useQueryText(filters.q, commitText);

  const deferredText = useDeferredValue(text);
  const suggestions = useMemo(
    () =>
      suggestKeywords(JOBS, deferredText)
        .filter((item) => item.label.toLowerCase() !== deferredText.trim().toLowerCase())
        .map(({ label, kind }) => ({ label, hint: kind })),
    [deferredText],
  );

  const shown = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const active = countActive(filters);
  const query = filtersToParams(filters).toString();
  const alreadySaved = searches.some((item) => item.query === query);

  const keepSearch = () => {
    const name = describeSearch(filters);
    saveSearch(name, query);
    toast({
      title: 'Search saved',
      text: name,
      action: { label: 'View', onClick: () => navigate('/dashboard#searches') },
    });
  };

  return (
    <>
      <section className="border-b border-mist-200 bg-mist-100">
        <div className="shell py-9 sm:py-12">
          <h1 className="type-page">Find jobs</h1>
          <form
            role="search"
            aria-label="Jobs"
            className="mt-6 flex max-w-3xl gap-2.5"
            onSubmit={(event) => {
              event.preventDefault();
              setFilters({ q: text });
            }}
          >
            <Combobox
              id="jobs-keywords"
              label="Job title, skill or company"
              labelHidden
              placeholder="Job title, skill or company"
              icon={Search}
              value={text}
              onChange={setText}
              onSubmit={() => setFilters({ q: text })}
              suggestions={suggestions}
              className="min-w-0 flex-1"
            />
            <Button type="submit" className="h-12 max-sm:w-12 max-sm:px-0">
              <Search className="size-5 sm:hidden" aria-hidden="true" />
              <span className="max-sm:sr-only">Search Jobs</span>
            </Button>
          </form>
        </div>
      </section>

      <div className="shell grid grid-cols-1 gap-10 pt-6 pb-20 lg:grid-cols-[17rem_minmax(0,1fr)] lg:pt-10 xl:gap-14">
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="flex h-11 items-center justify-between">
            <h2 className="text-lg font-bold tracking-[-0.015em]">Filters</h2>
            {hasFilters(filters) && <TextLink onClick={search.clear}>Clear filters</TextLink>}
          </div>
          <div className="mt-2 border-t border-mist-200">
            <FilterPanel filters={filters} counts={search.counts} buckets={search.buckets} onChange={setFilters} />
          </div>
        </aside>

        <section aria-label="Results">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 max-lg:sticky max-lg:top-18 max-lg:z-20 max-lg:-mx-4.5 max-lg:bg-white max-lg:px-4.5 max-lg:py-2">
            <h2 className="text-lg font-bold tracking-[-0.015em]" aria-live="polite">
              {plural(results.length)}
              {hasFilters(filters) && <span className="font-normal text-mist-600 max-sm:hidden"> of {JOBS.length}</span>}
            </h2>
            <div className="flex items-center gap-2">
              {hasFilters(filters) && results.length > 0 && (
                <Button variant="ghost" onClick={keepSearch} disabled={alreadySaved} className="px-3.5 max-sm:hidden">
                  <BellRing className="size-4.5" aria-hidden="true" />
                  {alreadySaved ? 'Search saved' : 'Save search'}
                </Button>
              )}
              <Button variant="outline" onClick={() => setSheetOpen(true)} className="px-3.5 lg:hidden">
                <SlidersHorizontal className="size-4.5" aria-hidden="true" />
                Filters
                {active > 0 && <span className="grid size-5.5 place-items-center rounded-full bg-electric-600 text-[0.8125rem] text-white">{active}</span>}
              </Button>
              <Select id="jobs-sort" label="Sort by" variant="compact" align="right" value={search.sort} options={SORT_OPTIONS} onChange={search.setSort} />
            </div>
          </div>

          <ActiveFilters filters={filters} onChange={setFilters} onClear={search.clear} />

          {shown.length > 0 ? (
            <>
              <ul className="grid grid-cols-1 gap-4">
                {shown.map((job) => (
                  <li key={job.id} className="animate-fade-in">
                    <JobListItem job={job} highlight={user?.skills} />
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Pagination page={page} total={search.pages} onChange={search.setPage} />
              </div>
            </>
          ) : (
            <NoResults filters={filters} onChange={setFilters} onClear={search.clear} />
          )}
        </section>
      </div>

      <Modal
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title="Filters"
        footer={(close) => (
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" size="lg" onClick={search.clear} disabled={!hasFilters(filters)}>
              Clear filters
            </Button>
            <Button size="lg" onClick={() => close()}>
              Show {plural(results.length)}
            </Button>
          </div>
        )}
      >
        <FilterPanel idPrefix="sheet" filters={filters} counts={search.counts} buckets={search.buckets} onChange={setFilters} />
      </Modal>
    </>
  );
}
