// `id` doubles as the key for the matching window scene.
export const CATEGORIES = [
  { id: 'engineering', name: 'Engineering' },
  { id: 'design', name: 'Design' },
  { id: 'product', name: 'Product' },
  { id: 'data', name: 'Data & AI' },
  { id: 'marketing', name: 'Marketing' },
  { id: 'sales', name: 'Sales' },
  { id: 'finance', name: 'Finance' },
  { id: 'healthcare', name: 'Healthcare' },
  { id: 'operations', name: 'Operations' },
  { id: 'people', name: 'People & HR' },
  { id: 'education', name: 'Education' },
  { id: 'support', name: 'Customer Support' },
];

export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((category) => [category.id, category]));

export const JOB_TYPES = ['Full-time', 'Part-time', 'Remote', 'Internship'];

export const LEVELS = ['Entry level', 'Mid level', 'Senior', 'Lead'];
