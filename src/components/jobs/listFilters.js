import { CATEGORY_BY_ID } from '@/data/categories.js';
import { salaryLabel } from '@/lib/describeSearch.js';
import { SALARY_MAX, SALARY_MIN } from '@/lib/search.js';

/** Lists every filter in use as { key, label, change }, where `change` removes it. */
export function listActiveFilters(filters) {
  const items = [];
  if (filters.q.trim()) items.push({ key: 'q', label: `“${filters.q.trim()}”`, change: { q: '' } });
  for (const group of ['type', 'location', 'category', 'level']) {
    for (const value of filters[group]) {
      items.push({
        key: `${group}-${value}`,
        label: group === 'category' ? (CATEGORY_BY_ID[value]?.name ?? value) : value,
        change: { [group]: filters[group].filter((item) => item !== value) },
      });
    }
  }
  if (filters.salaryMin > SALARY_MIN || filters.salaryMax < SALARY_MAX) {
    items.push({ key: 'salary', label: salaryLabel(filters.salaryMin, filters.salaryMax), change: { salaryMin: SALARY_MIN, salaryMax: SALARY_MAX } });
  }
  return items;
}
