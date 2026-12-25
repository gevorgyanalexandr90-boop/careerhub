import { useEffect } from 'react';

/** Closes a menu or popover on an outside press, Escape, or when focus leaves it. */
export function useDismiss(ref, open, onClose) {
  useEffect(() => {
    if (!open) return undefined;

    const onPointer = (event) => {
      if (!ref.current?.contains(event.target)) onClose();
    };
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      }
    };
    // Pressing inside the menu can move focus to a wrapper around it, such as
    // <main>. That is not leaving, so only focus on something else counts.
    const onFocus = ({ target }) => {
      const root = ref.current;
      if (root && target instanceof Node && !root.contains(target) && !target.contains(root)) onClose();
    };

    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('focusin', onFocus);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey, true);
      document.removeEventListener('focusin', onFocus);
    };
  }, [ref, open, onClose]);
}
