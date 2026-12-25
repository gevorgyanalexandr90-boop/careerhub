import { useState } from 'react';
import Checkbox from '@/components/ui/Checkbox.jsx';
import Disclosure from '@/components/ui/Disclosure.jsx';
import TextLink from '@/components/ui/TextLink.jsx';
import { CATEGORIES, JOB_TYPES, LEVELS } from '@/data/categories.js';
import { LOCATIONS } from '@/data/jobs/index.js';
import SalaryFilter from './SalaryFilter.jsx';

const SHORT_LIST = 6;
const toggle = (list, value) => (list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);

function Group({ title, children, defaultOpen = true }) {
  return (
    <Disclosure title={title} defaultOpen={defaultOpen} className="border-b border-mist-200 last:border-b-0" buttonClassName="py-4">
      <div className="pb-4">{children}</div>
    </Disclosure>
  );
}

function Options({ name, options, selected, counts, onChange }) {
  return options.map(({ value, label }) => (
    <Checkbox key={value} name={name} value={value} checked={selected.includes(value)} count={counts[value] ?? 0} onChange={() => onChange(toggle(selected, value))}>
      {label}
    </Checkbox>
  ));
}

const plain = (values) => values.map((value) => ({ value, label: value }));
const CATEGORY_OPTIONS = CATEGORIES.map(({ id, name }) => ({ value: id, label: name }));

/** All filters. Used in the sidebar and in the sheet on small screens. */
export default function FilterPanel({ filters, counts, buckets, onChange, idPrefix = 'filter' }) {
  const [allPlaces, setAllPlaces] = useState(false);

  // Places with the most jobs first, and anything already picked stays visible.
  const ranked = [...LOCATIONS].sort((a, b) => (counts.location[b] ?? 0) - (counts.location[a] ?? 0) || a.localeCompare(b));
  const extra = filters.location.filter((place) => !LOCATIONS.includes(place));
  const top = ranked.slice(0, SHORT_LIST);
  const places = allPlaces ? [...LOCATIONS] : [...new Set([...filters.location.filter((place) => !top.includes(place)), ...top])];

  return (
    <div>
      <Group title="Job type">
        <Options name={`${idPrefix}-type`} options={plain(JOB_TYPES)} selected={filters.type} counts={counts.type} onChange={(type) => onChange({ type })} />
      </Group>
      <Group title="Salary">
        <SalaryFilter min={filters.salaryMin} max={filters.salaryMax} buckets={buckets} onChange={onChange} />
      </Group>
      <Group title="Location">
        <Options
          name={`${idPrefix}-location`}
          options={plain([...new Set([...extra, ...places])])}
          selected={filters.location}
          counts={counts.location}
          onChange={(location) => onChange({ location })}
        />
        <TextLink onClick={() => setAllPlaces((value) => !value)} className="mt-2 text-[0.9375rem]">
          {allPlaces ? 'Show fewer places' : `Show all ${LOCATIONS.length} places`}
        </TextLink>
      </Group>
      <Group title="Category">
        <Options name={`${idPrefix}-category`} options={CATEGORY_OPTIONS} selected={filters.category} counts={counts.category} onChange={(category) => onChange({ category })} />
      </Group>
      <Group title="Experience">
        <Options name={`${idPrefix}-level`} options={plain(LEVELS)} selected={filters.level} counts={counts.level} onChange={(level) => onChange({ level })} />
      </Group>
    </div>
  );
}
