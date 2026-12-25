import { useCallback, useEffect, useState } from 'react';
import { onStoreChange, readStore, writeStore } from '@/lib/storage.js';

/** useState that is remembered in localStorage and kept in step across tabs. */
export function useStoredState(key, fallback) {
  const [state, setState] = useState(() => ({ key, value: readStore(key, fallback) }));

  // The key changes when someone signs in or out: load that person's data.
  if (state.key !== key) {
    setState({ key, value: readStore(key, fallback) });
  }

  const setValue = useCallback(
    (update) => {
      setState((current) => {
        const base = current.key === key ? current.value : readStore(key, fallback);
        const value = typeof update === 'function' ? update(base) : update;
        writeStore(key, value);
        return { key, value };
      });
    },
    [key, fallback],
  );

  useEffect(
    () => onStoreChange(key, (value) => setState({ key, value: value ?? fallback })),
    [key, fallback],
  );

  return [state.key === key ? state.value : fallback, setValue];
}
