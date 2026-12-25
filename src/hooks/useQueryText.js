import { useEffect, useState } from 'react';

/**
 * State for a text field whose value also lives in the URL.
 * The field answers at once and `onCommit` runs after a short pause. A new
 * value from outside, such as a link or the Back button, replaces the text.
 */
export function useQueryText(value, onCommit, delay = 250) {
  const [field, setField] = useState({ text: value, known: value, sent: value });

  if (field.known !== value) {
    // Our own update coming back must not undo what was typed since.
    setField(value === field.sent ? { ...field, known: value } : { text: value, known: value, sent: value });
  }

  const { text, known } = field;

  useEffect(() => {
    const next = text.trim();
    if (next === known) return undefined;
    const timer = setTimeout(() => {
      setField((current) => ({ ...current, sent: next }));
      onCommit(next);
    }, delay);
    return () => clearTimeout(timer);
  }, [text, known, onCommit, delay]);

  const setText = (next) => setField((current) => ({ ...current, text: next }));
  return [text, setText];
}
