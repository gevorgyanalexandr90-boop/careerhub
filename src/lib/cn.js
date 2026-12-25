/** Joins class names and skips anything falsy. */
export function cn(...parts) {
  return parts.flat().filter(Boolean).join(' ');
}
