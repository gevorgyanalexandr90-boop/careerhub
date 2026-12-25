/** Small stable number for a string, used to vary the drawings per job. */
export function hashOf(text) {
  let hash = 7;
  for (let i = 0; i < text.length; i += 1) hash = (hash * 31 + text.charCodeAt(i)) % 100003;
  return hash;
}

const shuffle = (jobs) => [...jobs].sort((a, b) => ((hashOf(a.id) * 7919) % 10007) - ((hashOf(b.id) * 7919) % 10007));

/**
 * A fixed, mixed-up order for the windows. New and older jobs alternate
 * unevenly, so at any screen size a bit more than half of the lights are on.
 */
export function mixJobs(jobs, isNew) {
  const fresh = shuffle(jobs.filter(isNew));
  const older = shuffle(jobs.filter((job) => !isNew(job)));
  return jobs.map((_, index) => {
    const wantsFresh = (index * index * 7 + index * 3) % 11 < 6;
    return (wantsFresh ? fresh.shift() : older.shift()) ?? fresh.shift() ?? older.shift();
  });
}

/**
 * Chooses which job sits in which window.
 * Jobs that match a search must be visible, so any that would fall outside the
 * open slots trade places with jobs that do not match.
 *
 * `slots` is the number of windows, `open` lists the slots nothing covers.
 */
export function arrangeWindows(order, lit, slots, open) {
  const grid = order.slice(0, slots);
  const visible = new Set(open.map((slot) => grid[slot]?.id));
  const rank = [...lit];
  const waiting = order
    .filter((job) => lit.has(job.id) && !visible.has(job.id))
    .sort((a, b) => rank.indexOf(a.id) - rank.indexOf(b.id));
  const free = open.filter((slot) => grid[slot] && !lit.has(grid[slot].id));
  const count = Math.min(waiting.length, free.length);

  for (let i = 0; i < count; i += 1) {
    const slot = free[Math.floor(((i + 0.5) * free.length) / count)];
    const job = waiting[i];
    const from = grid.indexOf(job);
    if (from >= 0) grid[from] = grid[slot];
    grid[slot] = job;
  }
  return grid;
}
