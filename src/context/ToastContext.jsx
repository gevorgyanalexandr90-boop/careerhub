import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CircleAlert, CircleCheck, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

const ICONS = { success: CircleCheck, error: CircleAlert, info: Info };
const ICON_COLORS = { success: 'text-[#5fd3a4]', error: 'text-[#ff9aa6]', info: 'text-electric-300' };
const VISIBLE_MS = 5000;

function Toast({ toast, onDismiss }) {
  const Icon = ICONS[toast.tone];
  return (
    <div className="pointer-events-auto flex w-full animate-toast-in items-start gap-3 rounded-2xl bg-navy-900 py-3.5 pr-2 pl-4 text-white shadow-pop ring-1 ring-white/15">
      <Icon className={`mt-0.5 size-5 shrink-0 ${ICON_COLORS[toast.tone]}`} aria-hidden="true" />
      <div className="min-w-0 flex-1 text-[0.9375rem] leading-snug">
        <p className="font-semibold">{toast.title}</p>
        {toast.text && <p className="mt-0.5 text-navy-200">{toast.text}</p>}
      </div>
      {toast.action && (
        <button
          type="button"
          onClick={() => {
            toast.action.onClick();
            onDismiss(toast.id);
          }}
          className="-my-1.5 shrink-0 rounded-lg px-3 py-2 text-[0.9375rem] font-semibold text-electric-200 hover:bg-white/10 hover:text-white"
        >
          {toast.action.label}
        </button>
      )}
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss message"
        className="-my-1.5 grid size-9 shrink-0 place-items-center rounded-lg text-navy-300 hover:bg-white/10 hover:text-white"
      >
        <X className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(1);
  const timers = useRef(new Map());

  const dismiss = useCallback((id) => {
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setToasts((list) => list.filter((toast) => toast.id !== id));
  }, []);

  /** toast({ title, text?, tone?, action?: { label, onClick } }) */
  const toast = useCallback(
    (options) => {
      const id = nextId.current;
      nextId.current += 1;
      setToasts((list) => [...list.slice(-2), { tone: 'success', ...options, id }]);
      timers.current.set(
        id,
        setTimeout(() => dismiss(id), options.action ? VISIBLE_MS + 2000 : VISIBLE_MS),
      );
    },
    [dismiss],
  );

  const clear = useCallback(() => {
    for (const timer of timers.current.values()) clearTimeout(timer);
    timers.current.clear();
    setToasts([]);
  }, []);

  const value = useMemo(() => ({ toast, clear }), [toast, clear]);

  return (
    <ToastContext value={value}>
      {children}
      {createPortal(
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-60 flex flex-col items-center gap-2.5 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-104 sm:items-end"
        >
          {toasts.map((item) => (
            <Toast key={item.id} toast={item} onDismiss={dismiss} />
          ))}
        </div>,
        document.body,
      )}
    </ToastContext>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useToast = () => useContext(ToastContext).toast;

/** Clears the messages, for example when a dialog opens where they would sit. */
// eslint-disable-next-line react-refresh/only-export-components
export const useClearToasts = () => useContext(ToastContext).clear;
