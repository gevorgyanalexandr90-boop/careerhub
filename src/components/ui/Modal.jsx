import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useClearToasts } from '@/context/ToastContext.jsx';
import { cn } from '@/lib/cn.js';

const FOCUSABLE =
  'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

const EXIT_MS = 170;

const WIDTHS = { sm: 'sm:max-w-md', md: 'sm:max-w-xl', lg: 'sm:max-w-2xl' };

let openCount = 0;

/** Keeps the page behind a dialog from scrolling or taking focus. */
function freezePage() {
  const page = document.documentElement;
  openCount += 1;
  if (openCount === 1) {
    // Fill the gap the scrollbar leaves, so nothing jumps sideways.
    page.style.paddingRight = `${window.innerWidth - page.clientWidth}px`;
    page.style.overflow = 'hidden';
    document.getElementById('root')?.setAttribute('inert', '');
  }
  return () => {
    openCount -= 1;
    if (openCount > 0) return;
    page.style.paddingRight = '';
    page.style.overflow = '';
    document.getElementById('root')?.removeAttribute('inert');
  };
}

const resolve = (content, close) => (typeof content === 'function' ? content(close) : content);

function Dialog({ onClose, title, hideTitle, description, children, footer, size, sheet }) {
  const id = useId();
  const panelRef = useRef(null);
  const clearToasts = useClearToasts();
  const [closing, setClosing] = useState(false);

  // Plays the exit animation first, then tells the parent.
  const close = useCallback(
    (after) => {
      setClosing(true);
      setTimeout(() => {
        onClose();
        if (typeof after === 'function') after();
      }, EXIT_MS);
    },
    [onClose],
  );

  useEffect(() => {
    clearToasts();
    const previous = document.activeElement;
    const release = freezePage();
    const panel = panelRef.current;
    (panel.querySelector('[data-autofocus]') ?? panel).focus({ preventScroll: true });
    return () => {
      release();
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true });
    };
  }, [clearToasts]);

  const onKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      close();
      return;
    }
    if (event.key !== 'Tab') return;
    const items = [...panelRef.current.querySelectorAll(FOCUSABLE)].filter((item) => item.offsetParent !== null);
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    const current = document.activeElement;
    if (event.shiftKey && (current === first || current === panelRef.current)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && current === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div className={cn('modal fixed inset-0 z-50 flex justify-center', !sheet && 'sm:p-6')} data-closing={closing} onKeyDown={onKeyDown}>
      <div className="modal-backdrop absolute inset-0 bg-navy-950/55" onClick={() => close()} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        aria-describedby={description ? `${id}-description` : undefined}
        tabIndex={-1}
        className={cn(
          'modal-panel relative mt-auto flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-pop outline-none',
          !sheet && ['sm:my-auto sm:max-h-[90dvh] sm:rounded-3xl', WIDTHS[size]],
        )}
      >
        <header className={cn('flex items-start gap-4 px-5 pt-5 sm:px-7 sm:pt-6', hideTitle ? 'absolute top-0 right-0 z-10' : 'pb-4')}>
          <div className={hideTitle ? 'sr-only' : 'min-w-0 flex-1'}>
            <h2 id={`${id}-title`} className="text-xl leading-snug font-bold tracking-[-0.02em] font-stretch-[106%]">
              {title}
            </h2>
            {description && (
              <p id={`${id}-description`} className="mt-1 text-[0.9375rem] text-mist-600">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => close()}
            aria-label="Close"
            className="-mt-1.5 -mr-2 grid size-11 shrink-0 place-items-center rounded-full text-mist-600 transition-colors hover:bg-mist-100 hover:text-navy-900"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6 sm:px-7">{resolve(children, close)}</div>
        {footer && (
          <footer className="border-t border-mist-200 bg-white px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-7">
            {resolve(footer, close)}
          </footer>
        )}
      </div>
    </div>
  );
}

/**
 * A dialog that rises from the bottom on phones and opens in the middle on
 * larger screens. `sheet` keeps it at the bottom on every size.
 * `children` and `footer` may be functions that receive `close(after)`.
 */
export default function Modal({ open, size = 'md', sheet = false, ...props }) {
  if (!open) return null;
  return createPortal(<Dialog size={size} sheet={sheet} {...props} />, document.body);
}
