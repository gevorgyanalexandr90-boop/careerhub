import { useCallback, useMemo } from 'react';
import { JOBS } from '@/data/jobs/index.js';
import { useQueryParams } from '@/hooks/useQueryParams.js';
import { countOptions, EMPTY_FILTERS, filterJobs, filtersFromParams, filtersToParams, salaryBuckets, sortJobs } from '@/lib/search.js';

export const PAGE_SIZE = 8;

export const SORT_OPTIONS = [
  { value: 'relevance', label: 'Most relevant' },
  { value: 'newest', label: 'Newest first' },
  { value: 'salary', label: 'Highest pay' },
];

const IN_PLACE = { replace: true, preventScrollReset: true };

/** Reads the search from the URL, and gives back results plus ways to change it. */
export function useJobSearch(skills) {
  const [params, setParams] = useQueryParams();

  const { filters, sort, wantedPage } = useMemo(() => {
    const wantedSort = params.get('sort');
    return {
      filters: filtersFromParams(params),
      sort: SORT_OPTIONS.some((option) => option.value === wantedSort) ? wantedSort : 'relevance',
      wantedPage: Number(params.get('page')) || 1,
    };
  }, [params]);

  const results = useMemo(() => sortJobs(filterJobs(JOBS, filters), sort, { q: filters.q, skills }), [filters, sort, skills]);
  const counts = useMemo(() => countOptions(JOBS, filters), [filters]);
  const buckets = useMemo(() => salaryBuckets(JOBS, filters), [filters]);

  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const page = Math.min(Math.max(1, wantedPage), pages);

  const write = useCallback(
    (nextFilters, nextSort, nextPage, options) => {
      const next = filtersToParams(nextFilters);
      if (nextSort !== 'relevance') next.set('sort', nextSort);
      if (nextPage > 1) next.set('page', String(nextPage));
      setParams(next, options);
    },
    [setParams],
  );

  const setFilters = useCallback((change) => write({ ...filters, ...change }, sort, 1, IN_PLACE), [write, filters, sort]);
  const setSort = useCallback((value) => write(filters, value, 1, IN_PLACE), [write, filters]);
  const setPage = useCallback((value) => write(filters, sort, value), [write, filters, sort]);
  const clear = useCallback(() => write(EMPTY_FILTERS, sort, 1, IN_PLACE), [write, sort]);

  return { filters, setFilters, clear, sort, setSort, results, counts, buckets, page, pages, setPage };
}
