import { useDeferredValue, useMemo } from 'react';
import { LayoutGrid, MapPin, Search } from 'lucide-react';
import Button from '@/components/ui/Button.jsx';
import Combobox from '@/components/ui/Combobox.jsx';
import Select from '@/components/ui/Select.jsx';
import { CATEGORIES } from '@/data/categories.js';
import { JOBS, LOCATIONS } from '@/data/jobs/index.js';
import { suggestKeywords } from '@/lib/search.js';
import { cn } from '@/lib/cn.js';

const CATEGORY_OPTIONS = [{ value: '', label: 'All categories' }, ...CATEGORIES.map(({ id, name }) => ({ value: id, label: name }))];

const divider =
  'lg:before:absolute lg:before:top-1/2 lg:before:left-0 lg:before:h-9 lg:before:w-px lg:before:-translate-y-1/2 lg:before:bg-mist-300';

/** The large search bar: title or keywords, location, category. */
export default function SearchBar({ values, onChange, onSubmit, className }) {
  const deferredText = useDeferredValue(values.q);
  const deferredPlace = useDeferredValue(values.location);

  const keywords = useMemo(
    () => suggestKeywords(JOBS, deferredText).map(({ label, kind }) => ({ label, hint: kind })),
    [deferredText],
  );

  const places = useMemo(() => {
    const needle = deferredPlace.trim().toLowerCase();
    return LOCATIONS.filter((place) => !needle || place.toLowerCase().includes(needle))
      .filter((place) => place.toLowerCase() !== needle)
      .map((place) => {
        const count = JOBS.filter((job) => job.location === place).length;
        return { label: place, hint: `${count} ${count === 1 ? 'job' : 'jobs'}` };
      });
  }, [deferredPlace]);

  return (
    <form
      role="search"
      aria-label="Jobs"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      className={cn(
        'grid gap-0.5 rounded-[1.25rem] border border-mist-200 bg-white p-2 sm:gap-1.5 shadow-pop sm:grid-cols-2 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,1fr)_minmax(14.6rem,1fr)_auto] lg:items-center lg:gap-1',
        className,
      )}
    >
      <Combobox
        id="search-keywords"
        variant="bar"
        label="Job title or keywords"
        placeholder="Designer, nurse, Python"
        icon={Search}
        value={values.q}
        onChange={(q) => onChange({ q })}
        onSubmit={onSubmit}
        suggestions={keywords}
        className="sm:col-span-2 lg:col-span-1"
      />
      <Combobox
        id="search-location"
        variant="bar"
        label="Location"
        placeholder="City or remote"
        icon={MapPin}
        value={values.location}
        onChange={(location) => onChange({ location })}
        onSubmit={onSubmit}
        suggestions={places}
        className={divider}
      />
      <Select
        id="search-category"
        variant="bar"
        label="Job category"
        icon={LayoutGrid}
        value={values.category}
        options={CATEGORY_OPTIONS}
        onChange={(category) => onChange({ category })}
        className={divider}
      />
      <Button type="submit" size="lg" className="mt-1 h-13 rounded-xl px-7 sm:mt-0 sm:h-14 sm:col-span-2 lg:col-span-1 lg:h-16">
        Search Jobs
      </Button>
    </form>
  );
}
