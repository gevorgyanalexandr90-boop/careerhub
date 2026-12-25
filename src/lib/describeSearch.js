import { CATEGORY_BY_ID } from '@/data/categories.js';
import { formatMoney } from './salary.js';
import { SALARY_MAX, SALARY_MIN } from './search.js';

const list = new Intl.ListFormat('en', { type: 'disjunction' });
const city = (place) => (place.startsWith('Remote') ? place : place.replace(/, .*/, ''));

export function salaryLabel(min, max) {
  if (min > SALARY_MIN && max < SALARY_MAX) return `${formatMoney(min)} to ${formatMoney(max)}`;
  if (min > SALARY_MIN) return `Above ${formatMoney(min)}`;
  return `Below ${formatMoney(max)}`;
}

/** Turns filters into a short name, such as "Remote design jobs above $120k". */
export function describeSearch(filters) {
  const contracts = filters.type.filter((type) => type !== 'Remote');
  const parts = [
    filters.level.length ? list.format(filters.level) : '',
    filters.type.includes('Remote') ? 'remote' : '',
    contracts.length ? list.format(contracts) : '',
    filters.category.length ? list.format(filters.category.map((id) => CATEGORY_BY_ID[id]?.name ?? id)) : '',
    'jobs',
    filters.q.trim() ? `for “${filters.q.trim()}”` : '',
    filters.location.length ? `in ${list.format(filters.location.slice(0, 3).map(city))}` : '',
    filters.salaryMin > SALARY_MIN || filters.salaryMax < SALARY_MAX ? salaryLabel(filters.salaryMin, filters.salaryMax).replace(/^(Above|Below)/, (word) => word.toLowerCase()) : '',
  ];
  const text = parts
    .filter(Boolean)
    .join(' ')
    .replace(/\b(Design|Engineering|Product|Marketing|Sales|Finance|Healthcare|Operations|Education|Customer Support|Full-time|Part-time|Internship|Entry level|Mid level|Senior|Lead)\b/g, (word) => word.toLowerCase());
  return text.charAt(0).toUpperCase() + text.slice(1);
}
