import { useCallback } from 'react';
import { useSearchParams } from 'react-router';

/**
 * Search params for filters, tabs and sorting.
 * Page changes run as a React transition, which is right for a new page but
 * makes a ticked box lag. These updates are applied at once instead.
 */
export function useQueryParams() {
  const [params, setSearchParams] = useSearchParams();
  const setParams = useCallback((next, options) => setSearchParams(next, { flushSync: true, ...options }), [setSearchParams]);
  return [params, setParams];
}
