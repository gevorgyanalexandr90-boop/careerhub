/** Short form for tight spaces: "Austin" or "Remote, US". */
export const cityLabel = (job) => (job.remote ? job.location : job.location.replace(/, .*/, ''));

/** Where the work happens, without repeating "Remote" for remote jobs. */
export const placeLabel = (job) => (job.remote ? job.location : `${job.location} (${job.workplace.toLowerCase()})`);
