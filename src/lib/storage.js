// localStorage can be full, blocked or missing (private windows, embedded
// frames), so every call is guarded and falls back to memory for the visit.
const PREFIX = 'careerhub:';
const memory = new Map();

export function readStore(key, fallback) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (raw !== null) return JSON.parse(raw);
  } catch {
    // Fall through to the in-memory copy.
  }
  return memory.has(key) ? memory.get(key) : fallback;
}

export function writeStore(key, value) {
  memory.set(key, value);
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeStore(key) {
  memory.delete(key);
  try {
    window.localStorage.removeItem(PREFIX + key);
  } catch {
    // Nothing to clean up when storage is unavailable.
  }
}

/** Runs `callback` when another tab changes one of our keys. */
export function onStoreChange(key, callback) {
  const listener = (event) => {
    if (event.key === PREFIX + key) callback(readStore(key, undefined));
  };
  window.addEventListener('storage', listener);
  return () => window.removeEventListener('storage', listener);
}
