import { LEVELS } from '@/data/categories.js';
import { closestWord, fold, parseQuery, RELATED_WORDS, tokenize, unify } from './words.js';

export const SALARY_MIN = 0;
export const SALARY_MAX = 220000;
export const SALARY_STEP = 10000;

export const EMPTY_FILTERS = {
  q: '',
  location: [],
  category: [],
  type: [],
  level: [],
  salaryMin: SALARY_MIN,
  salaryMax: SALARY_MAX,
};

const indexCache = new WeakMap();

const wordsOf = (texts) => [...new Set(texts.flatMap((text) => [...tokenize(text), ...tokenize(unify(text))]))];

function indexOf(job) {
  let index = indexCache.get(job);
  if (!index) {
    index = {
      title: unify(job.title),
      titleWords: wordsOf([job.title]),
      companyWords: wordsOf([job.companyName]),
      skills: job.skills.map(unify),
      skillWords: wordsOf(job.skills),
      categoryWords: wordsOf([job.categoryName]),
      factWords: wordsOf([job.location, job.type, job.workplace, job.level]),
      description: unify(job.about.join(' ')),
    };
    indexCache.set(job, index);
  }
  return index;
}

/** Points for one word: titles count most, then skills, company, category and facts. */
function scoreWord(index, word, wholeShortWords) {
  const whole = wholeShortWords && word.length < 3;
  const inAny = (list) => list.some((part) => (whole ? part === word : part.startsWith(word)));

  if (index.titleWords.includes(word)) return 40;
  if (inAny(index.titleWords)) return 30;
  if (index.skills.includes(word)) return 24;
  if (inAny(index.companyWords)) return 20;
  if (inAny(index.skillWords)) return 18;
  if (inAny(index.categoryWords)) return 14;
  if (inAny(index.factWords)) return 12;
  return 0;
}

// How far a search goes. Each step is only taken when the one before finds nothing.
const WHOLE_SHORT_WORDS = 0; // "go" and "us" as words of their own
const WORD_STARTS = 1; // "de", on the way to "design"
const DESCRIPTIONS = 2; // mentioned in the text, as in "you will work with our designers"

/**
 * How well a job answers a search. Zero means no match.
 * Every word has to be found, either itself or through a related word, which
 * earns less.
 */
export function scoreJob(job, query, depth = DESCRIPTIONS) {
  const { words, phrase } = parseQuery(query);
  if (words.length === 0) return 1;

  const index = indexOf(job);
  let score = 0;
  for (const { forms, related } of words) {
    const points = (word) => scoreWord(index, word, depth === WHOLE_SHORT_WORDS);
    const direct = Math.max(...forms.map(points));
    const indirect = Math.max(0, ...related.map(points)) * 0.6;
    const mentioned = depth === DESCRIPTIONS && forms.some((form) => form.length > 2 && index.description.includes(form)) ? 4 : 0;
    const best = Math.max(direct, indirect, mentioned);
    if (best === 0) return 0;
    score += best;
  }

  if (index.title === phrase) score += 80;
  else if (index.title.startsWith(phrase)) score += 40;
  else if (index.title.includes(phrase)) score += 25;
  return score;
}

const depthFor = (jobs, query) =>
  [WHOLE_SHORT_WORDS, WORD_STARTS].find((depth) => jobs.some((job) => scoreJob(job, query, depth) > 0)) ?? DESCRIPTIONS;

const matchesLocation = (job, wanted) =>
  wanted.length === 0 || wanted.some((place) => fold(job.location).includes(fold(place)));

const matchesCategory = (job, wanted) => wanted.length === 0 || wanted.includes(job.category);

const matchesLevel = (job, wanted) => wanted.length === 0 || wanted.includes(job.level);

// Full-time, Part-time and Internship describe the contract, Remote describes
// the place. Picking "Full-time" and "Remote" therefore means remote full-time jobs.
function matchesType(job, wanted) {
  const contracts = wanted.filter((type) => type !== 'Remote');
  if (wanted.includes('Remote') && !job.remote) return false;
  return contracts.length === 0 || contracts.includes(job.type);
}

const matchesSalary = (job, min, max) =>
  job.yearly[1] >= min && (max >= SALARY_MAX || job.yearly[0] <= max);

const CHECKS = {
  q: (job, filters, depth) => scoreJob(job, filters.q, depth) > 0,
  location: (job, filters) => matchesLocation(job, filters.location),
  category: (job, filters) => matchesCategory(job, filters.category),
  type: (job, filters) => matchesType(job, filters.type),
  level: (job, filters) => matchesLevel(job, filters.level),
  salary: (job, filters) => matchesSalary(job, filters.salaryMin, filters.salaryMax),
};

/** Filters jobs. `skip` leaves one group out, which is how option counts are made. */
export function filterJobs(jobs, filters, skip) {
  const checks = Object.entries(CHECKS).filter(([name]) => name !== skip);
  const depth = depthFor(jobs, filters.q);
  return jobs.filter((job) => checks.every(([, check]) => check(job, filters, depth)));
}

export function sortJobs(jobs, sort, { q = '', skills = [] } = {}) {
  const list = [...jobs];
  if (sort === 'newest') return list.sort((a, b) => b.postedAt - a.postedAt || b.applicants - a.applicants);
  if (sort === 'salary') return list.sort((a, b) => b.yearly[1] - a.yearly[1]);

  const mine = new Set(skills.map(fold));
  const relevance = (job) => {
    const shared = job.skills.filter((skill) => mine.has(fold(skill))).length;
    return scoreJob(job, q) + shared * 6 + (job.featured ? 5 : 0) - job.daysAgo * 0.2;
  };
  const scores = new Map(list.map((job) => [job, relevance(job)]));
  return list.sort((a, b) => scores.get(b) - scores.get(a));
}

export function countOptions(jobs, filters) {
  const byLocation = filterJobs(jobs, filters, 'location');
  const byCategory = filterJobs(jobs, filters, 'category');
  const byLevel = filterJobs(jobs, filters, 'level');
  const byType = filterJobs(jobs, filters, 'type');
  const contracts = filters.type.filter((type) => type !== 'Remote');

  const tally = (list, key) =>
    list.reduce((counts, job) => {
      counts[job[key]] = (counts[job[key]] ?? 0) + 1;
      return counts;
    }, {});

  const forContracts = filters.type.includes('Remote') ? byType.filter((job) => job.remote) : byType;
  const forRemote = contracts.length ? byType.filter((job) => contracts.includes(job.type)) : byType;

  return {
    location: tally(byLocation, 'location'),
    category: tally(byCategory, 'category'),
    level: tally(byLevel, 'level'),
    type: { ...tally(forContracts, 'type'), Remote: forRemote.filter((job) => job.remote).length },
  };
}

/** Bars for the salary filter: how many jobs pay around each step. */
export function salaryBuckets(jobs, filters) {
  const list = filterJobs(jobs, filters, 'salary');
  const count = Math.ceil((SALARY_MAX - SALARY_MIN) / SALARY_STEP);
  return Array.from({ length: count }, (_, i) => {
    const from = SALARY_MIN + i * SALARY_STEP;
    const to = from + SALARY_STEP;
    return { from, to, count: list.filter((job) => job.yearly[0] < to && job.yearly[1] >= from).length };
  });
}

export function hasFilters(filters) {
  return countActive(filters) > 0 || filters.q.trim() !== '';
}

/** Number of filters in use, not counting the search words. */
export function countActive(filters) {
  return (
    filters.location.length +
    filters.category.length +
    filters.type.length +
    filters.level.length +
    (filters.salaryMin > SALARY_MIN || filters.salaryMax < SALARY_MAX ? 1 : 0)
  );
}

/* ---------------------------------------------------------------- */
/* Filters <-> URL, so a search can be shared, saved and revisited    */
/* ---------------------------------------------------------------- */

export function filtersFromParams(params) {
  const number = (key, fallback) => {
    const value = Number(params.get(key));
    return params.has(key) && Number.isFinite(value) ? Math.min(Math.max(value, SALARY_MIN), SALARY_MAX) : fallback;
  };
  return {
    q: params.get('q') ?? '',
    location: params.getAll('location'),
    category: params.getAll('category'),
    type: params.getAll('type'),
    level: params.getAll('level').filter((level) => LEVELS.includes(level)),
    salaryMin: number('min', SALARY_MIN),
    salaryMax: number('max', SALARY_MAX),
  };
}

export function filtersToParams(filters) {
  const params = new URLSearchParams();
  if (filters.q.trim()) params.set('q', filters.q.trim());
  for (const key of ['location', 'category', 'type', 'level']) {
    for (const value of filters[key]) params.append(key, value);
  }
  if (filters.salaryMin > SALARY_MIN) params.set('min', String(filters.salaryMin));
  if (filters.salaryMax < SALARY_MAX) params.set('max', String(filters.salaryMax));
  return params;
}

export function jobsPath(partial = {}) {
  const query = filtersToParams({ ...EMPTY_FILTERS, ...partial }).toString();
  return query ? `/jobs?${query}` : '/jobs';
}

/* ---------------------------------------------------------------- */
/* Suggestions and matching                                          */
/* ---------------------------------------------------------------- */

export function suggestKeywords(jobs, text, limit = 7) {
  const needle = fold(text).trim();
  if (needle.length < 2) return [];
  const seen = new Map();
  const add = (label, kind, weight) => {
    const name = fold(label);
    const starts = name.startsWith(needle);
    if (!starts && !tokenize(label).some((word) => word.startsWith(needle)) && !name.includes(needle)) return;
    const key = `${kind}:${name}`;
    const entry = seen.get(key) ?? { label, kind, count: 0, weight: weight + (starts ? 10 : 0) };
    entry.count += 1;
    seen.set(key, entry);
  };
  for (const job of jobs) {
    add(job.title, 'Job title', 6);
    add(job.companyName, 'Company', 4);
    for (const skill of job.skills) add(skill, 'Skill', 3);
  }
  const names = new Set();
  return [...seen.values()]
    .sort((a, b) => b.weight + b.count - (a.weight + a.count) || a.label.localeCompare(b.label))
    .filter((entry) => {
      const name = fold(entry.label);
      if (names.has(name)) return false;
      names.add(name);
      return true;
    })
    .slice(0, limit);
}

/** A corrected search for one that finds nothing, such as "desinger". */
export function correctQuery(jobs, query) {
  const known = new Set(RELATED_WORDS);
  for (const job of jobs) {
    const { titleWords, skillWords, companyWords, categoryWords, factWords } = indexOf(job);
    for (const word of [...titleWords, ...skillWords, ...companyWords, ...categoryWords, ...factWords]) known.add(word);
  }
  const words = parseQuery(query).words.map(({ word, forms }) =>
    forms.some((form) => known.has(form)) ? word : (closestWord(word, known) ?? word),
  );
  const corrected = words.join(' ');
  const works = corrected !== parseQuery(query).phrase && filterJobs(jobs, { ...EMPTY_FILTERS, q: corrected }).length > 0;
  return works ? corrected : null;
}

export function sharedSkills(job, skills) {
  const mine = new Set(skills.map(fold));
  return job.skills.filter((skill) => mine.has(fold(skill)));
}

/** Jobs that resemble this one: same field first, then shared skills, level and place. */
export function similarJobs(jobs, job, limit = 3) {
  return jobs
    .filter((other) => other.id !== job.id)
    .map((other) => {
      let score = 0;
      if (other.category === job.category) score += 6;
      score += sharedSkills(other, job.skills).length * 3;
      if (other.level === job.level) score += 1.5;
      if (other.type === job.type) score += 1;
      if (other.location === job.location) score += 1.5;
      if (other.remote && job.remote) score += 1;
      return { other, score: score - other.daysAgo * 0.02 };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ other }) => other);
}

/** Jobs that fit a profile, each with the reasons it was picked. */
export function recommendJobs(jobs, profile, { exclude = [], limit = 6 } = {}) {
  const skip = new Set(exclude);
  const preferences = profile.preferences ?? {};
  return jobs
    .filter((job) => !skip.has(job.id))
    .map((job) => {
      const shared = sharedSkills(job, profile.skills ?? []);
      let score = shared.length * 4;
      if (preferences.categories?.includes(job.category)) score += 6;
      if (preferences.types?.length && matchesType(job, preferences.types)) score += 1.5;
      if (preferences.locations?.includes(job.location)) score += 2.5;
      if (preferences.minSalary && job.yearly[1] < preferences.minSalary) score -= 5;
      return { job, shared, score: score - job.daysAgo * 0.05 };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
