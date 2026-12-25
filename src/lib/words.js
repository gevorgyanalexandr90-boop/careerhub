/** Lower case, without accents. */
export const fold = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

export const tokenize = (text) => fold(text).split(/[^a-z0-9+#.]+/).filter((word) => /[a-z0-9]/.test(word));

/* ---------------------------------------------------------------- */
/* How people write things                                           */
/* ---------------------------------------------------------------- */

// Different spellings of one term. Applied to the jobs and to the search.
const SPELLINGS = [
  [/\bfront[\s-]?end\b/g, 'frontend'],
  [/\bback[\s-]?end\b/g, 'backend'],
  [/\bfull[\s-]?stack\b/g, 'fullstack'],
  [/\bfull[\s-]?time\b/g, 'fulltime'],
  [/\bpart[\s-]?time\b/g, 'parttime'],
  [/\bon[\s-]?site\b/g, 'onsite'],
  [/\bnode\.?js\b/g, 'nodejs'],
  [/\bhuman resources?\b/g, 'hr'],
  [/\bcustomer (service|care)\b/g, 'customer support'],
  [/\b(work(ing)? from home|wfh|home office)\b/g, 'remote'],
  [/\bml\b/g, 'machine learning'],
  [/\bnyc\b/g, 'new york'],
  [/\bsf\b/g, 'san francisco'],
  [/\b(usa|u\.s\.a?\.?|united states)(?=\W|$)/g, 'us'],
];

export const unify = (text) => SPELLINGS.reduce((result, [pattern, name]) => result.replace(pattern, name), fold(text));

// Words that say nothing about the job itself, as in "marketing jobs in London".
const FILLER = new Set(
  'a an and any at career careers for hiring in job jobs me my near of on open opening openings or position positions role roles the to vacancies vacancy with work'.split(' '),
);

// Related words, looked up in titles, skills and categories only.
const RELATED = {
  accountant: ['bookkeeper', 'accounting'],
  accounting: ['accountant', 'bookkeeper'],
  admin: ['coordinator', 'assistant'],
  administrator: ['coordinator', 'assistant'],
  advertising: ['marketing', 'brand'],
  analytics: ['analyst'],
  animation: ['motion'],
  animator: ['motion'],
  artist: ['illustration', 'motion', 'brand'],
  assistant: ['coordinator', 'associate'],
  banking: ['financial', 'deal'],
  bookkeeping: ['bookkeeper'],
  cashier: ['retail', 'store'],
  coder: ['engineer'],
  coding: ['engineer', 'engineering'],
  copywriter: ['writer', 'copywriting', 'content'],
  courier: ['dispatch', 'logistics'],
  cybersecurity: ['security'],
  delivery: ['dispatch', 'logistics', 'fulfillment'],
  developer: ['engineer'],
  dev: ['engineer'],
  devops: ['reliability', 'kubernetes', 'terraform'],
  director: ['lead', 'senior'],
  doctor: ['practitioner', 'clinical'],
  driver: ['dispatch', 'logistics', 'fulfillment'],
  editor: ['editing', 'writer'],
  games: ['game', 'gameplay'],
  gaming: ['game', 'gameplay'],
  golang: ['go'],
  graduate: ['entry', 'intern'],
  graphic: ['brand', 'illustration', 'typography'],
  head: ['lead'],
  hospital: ['clinical', 'healthcare'],
  hotel: ['guest', 'hospitality'],
  infosec: ['security'],
  instructor: ['teacher', 'educator', 'teaching'],
  internship: ['intern'],
  it: ['technical', 'security', 'networking'],
  javascript: ['typescript', 'react', 'nodejs'],
  js: ['javascript', 'typescript', 'react', 'nodejs'],
  junior: ['entry', 'associate', 'intern'],
  k8s: ['kubernetes'],
  lawyer: ['law', 'contract'],
  legal: ['law', 'contract'],
  management: ['manager'],
  medicine: ['medical', 'clinical', 'healthcare'],
  mobile: ['ios', 'android'],
  nursing: ['nurse'],
  physician: ['practitioner', 'clinical'],
  postgres: ['postgresql'],
  programmer: ['engineer'],
  programming: ['engineer', 'engineering'],
  project: ['program', 'operations'],
  recruiter: ['talent', 'recruiting'],
  recruitment: ['talent', 'recruiting'],
  researcher: ['research'],
  scrum: ['program', 'roadmapping'],
  sdr: ['representative'],
  secretary: ['coordinator', 'assistant'],
  shop: ['store', 'retail'],
  software: ['engineer', 'engineering'],
  sre: ['reliability'],
  student: ['intern'],
  teacher: ['teaching', 'educator', 'education'],
  teaching: ['teacher', 'educator'],
  tester: ['testing', 'qa'],
  trainee: ['intern', 'entry'],
  trainer: ['training', 'educator'],
  ts: ['typescript'],
  tutor: ['teacher', 'teaching', 'education'],
  ui: ['ux', 'interface', 'design'],
  ux: ['ui', 'research', 'design'],
  video: ['motion', 'studio'],
  waiter: ['guest', 'hospitality'],
  warehouse: ['fulfillment', 'supply', 'logistics'],
  web: ['frontend', 'fullstack', 'backend'],
  writing: ['writer'],
};

/** Drops a plural s, so "designers" also finds "designer". */
const singular = (word) => (word.length > 3 && /[^su]s$/.test(word) ? word.slice(0, -1) : word);

let last = { query: null, parsed: null };

/** Splits a search into words, each with its other forms and related words. */
export function parseQuery(query) {
  if (last.query === query) return last.parsed;
  const phrase = unify(query).trim();
  const words = tokenize(phrase)
    .filter((word) => !FILLER.has(word))
    .map((word) => {
      const base = singular(word);
      return { word, forms: base === word ? [word] : [word, base], related: RELATED[word] ?? RELATED[base] ?? [] };
    });
  const parsed = { phrase: words.map(({ word }) => word).join(' '), words };
  last = { query, parsed };
  return parsed;
}

/* ---------------------------------------------------------------- */
/* Typing mistakes                                                   */
/* ---------------------------------------------------------------- */

/** Number of single-letter edits between two words, counting a swap as one. */
export function editDistance(a, b, limit = 2) {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let before = [];
  let previous = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i += 1) {
    const row = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(previous[j] + 1, row[j - 1] + 1, previous[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], before[j - 2] + 1);
    }
    before = previous;
    previous = row;
  }
  return previous[b.length];
}

/** The known word closest to a misspelled one with the same first letter, if any is near. */
export function closestWord(word, known) {
  const limit = word.length < 5 ? 0 : word.length < 8 ? 1 : 2;
  let best = null;
  let bestDistance = limit + 1;
  for (const candidate of known) {
    if (candidate[0] !== word[0]) continue;
    const distance = editDistance(word, candidate, limit);
    if (distance < bestDistance) {
      best = candidate;
      bestDistance = distance;
    }
  }
  return best;
}

export const RELATED_WORDS = Object.keys(RELATED);
