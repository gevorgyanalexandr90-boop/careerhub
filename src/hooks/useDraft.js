import { useCallback, useState } from 'react';
import { readStore, removeStore, writeStore } from '@/lib/storage.js';

/**
 * Form values that survive a reload or a closed dialog.
 * Never use it for passwords.
 */
export function useDraft(key, initial) {
  const storeKey = `draft:${key}`;
  const [values, setValues] = useState(() => ({ ...initial, ...readStore(storeKey, {}) }));
  const [restored] = useState(() => Object.keys(readStore(storeKey, {})).length > 0);

  const update = useCallback(
    (changes) => {
      setValues((current) => {
        const next = { ...current, ...changes };
        writeStore(storeKey, next);
        return next;
      });
    },
    [storeKey],
  );

  const clear = useCallback(() => removeStore(storeKey), [storeKey]);

  return { values, update, clear, restored };
}
