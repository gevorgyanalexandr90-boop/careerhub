const HOURS_PER_YEAR = 2080;

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

/** Hourly rates are turned into their full-time equivalent so jobs can be compared. */
export function yearlyPay([min, max], per) {
  return per === 'hour' ? [min * HOURS_PER_YEAR, max * HOURS_PER_YEAR] : [min, max];
}

/** 142000 becomes "$142k", 48 stays "$48". */
export function formatMoney(amount) {
  if (amount < 1000) return dollars.format(amount);
  return `$${Math.round(amount / 1000)}k`;
}

export const formatFullMoney = (amount) => dollars.format(amount);

export function formatPay({ pay: [min, max] }) {
  return `${formatMoney(min)} to ${formatMoney(max)}`;
}

export const payPeriod = ({ per }) => (per === 'hour' ? 'an hour' : 'a year');

export const midpoint = ([min, max]) => (min + max) / 2;

export function median(values) {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

export const medianPay = (jobs) => median(jobs.map((job) => midpoint(job.yearly)));
