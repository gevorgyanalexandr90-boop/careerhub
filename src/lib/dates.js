const DAY = 24 * 60 * 60 * 1000;

const shortDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });
const longDate = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
const weekdayDate = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
const timeOnly = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' });

export function startOfDay(value = new Date()) {
  const date = new Date(value);
  date.setHours(0, 0, 0, 0);
  return date;
}

export function daysFromToday(days) {
  const date = startOfDay();
  date.setDate(date.getDate() + days);
  return date;
}

/** Whole calendar days between two dates, positive when `later` comes after `earlier`. */
export function daysBetween(earlier, later) {
  return Math.round((startOfDay(later) - startOfDay(earlier)) / DAY);
}

export function timeAgo(value) {
  const days = daysBetween(value, new Date());
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 14) return '1 week ago';
  if (days < 31) return `${Math.floor(days / 7)} weeks ago`;
  if (days < 61) return '1 month ago';
  return `${Math.floor(days / 30)} months ago`;
}

export function timeUntil(value) {
  const days = daysBetween(new Date(), value);
  if (days < 0) return 'Closed';
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  return `In ${days} days`;
}

/** The next weekday at least `days` from today, at the given hour. */
export function upcomingWeekday(days, hour = 10, minute = 0) {
  const date = daysFromToday(days);
  while (date.getDay() === 0 || date.getDay() === 6) date.setDate(date.getDate() + 1);
  date.setHours(hour, minute, 0, 0);
  return date;
}

export const formatShortDate = (value) => shortDate.format(new Date(value));
export const formatLongDate = (value) => longDate.format(new Date(value));
export const formatWeekday = (value) => weekdayDate.format(new Date(value));
export const formatTime = (value) => timeOnly.format(new Date(value));
