import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { useDismiss } from '@/hooks/useDismiss.js';
import { cn } from '@/lib/cn.js';
import { LIST_BELOW, listSide, placeList } from '@/lib/placement.js';

const BUTTONS = {
  field:
    'flex h-12 w-full items-center gap-2.5 rounded-[0.625rem] border border-mist-300 bg-white px-3.5 text-left text-base text-navy-900 transition-colors hover:border-mist-400 aria-expanded:border-electric-500',
  bar: 'flex h-14.5 w-full items-center gap-3 sm:h-16 rounded-xl px-4 text-left text-base text-navy-900 transition-colors hover:bg-mist-100 aria-expanded:bg-mist-100',
  compact:
    'flex h-11 items-center gap-2 rounded-[0.625rem] border border-mist-300 bg-white px-3.5 text-left text-[0.9375rem] font-semibold text-navy-900 transition-colors hover:border-mist-400 aria-expanded:border-electric-500',
};

/**
 * Accessible single-choice menu (combobox button and listbox).
 * `options` is a list of { value, label, hint? }.
 * `variant`: "field" in forms, "bar" inside the search bar, "compact" in toolbars.
 */
export default function Select({
  id: givenId,
  label,
  value,
  options,
  onChange,
  icon: Icon,
  variant = 'field',
  align = 'left',
  className,
  placeholder = 'Select',
}) {
  const autoId = useId();
  const id = givenId ?? autoId;
  const rootRef = useRef(null);
  const listRef = useRef(null);
  const typed = useRef({ text: '', at: 0 });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [place, setPlace] = useState(LIST_BELOW);

  const selectedIndex = options.findIndex((option) => option.value === value);
  const selected = options[selectedIndex];

  const close = useCallback(() => setOpen(false), []);
  useDismiss(rootRef, open, close);

  const show = () => {
    setActive(Math.max(0, selectedIndex));
    setPlace(placeList(rootRef.current));
    setOpen(true);
  };

  const choose = (index) => {
    onChange(options[index].value);
    setOpen(false);
  };

  useEffect(() => {
    if (open) listRef.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const onKeyDown = (event) => {
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
        event.preventDefault();
        show();
      }
      return;
    }
    const last = options.length - 1;
    if (event.key === 'ArrowDown') setActive((index) => Math.min(last, index + 1));
    else if (event.key === 'ArrowUp') setActive((index) => Math.max(0, index - 1));
    else if (event.key === 'Home') setActive(0);
    else if (event.key === 'End') setActive(last);
    else if (event.key === 'Enter' || event.key === ' ') choose(active);
    else if (event.key === 'Tab') {
      setOpen(false);
      return;
    } else if (event.key.length === 1) {
      const now = Date.now();
      typed.current.text = now - typed.current.at > 700 ? event.key : typed.current.text + event.key;
      typed.current.at = now;
      const match = options.findIndex((option) => option.label.toLowerCase().startsWith(typed.current.text.toLowerCase()));
      if (match >= 0) setActive(match);
    } else return;
    event.preventDefault();
  };

  const text = selected?.label ?? placeholder;

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      <span id={`${id}-label`} className={variant === 'field' ? 'mb-1.5 block text-[0.9375rem] font-semibold text-navy-900' : 'sr-only'}>
        {label}
      </span>
      <button
        type="button"
        id={id}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}`}
        aria-activedescendant={open ? `${id}-option-${active}` : undefined}
        onClick={() => (open ? close() : show())}
        onKeyDown={onKeyDown}
        className={BUTTONS[variant]}
      >
        {Icon && <Icon className={cn('size-4.5 shrink-0', variant === 'bar' ? 'size-5 text-electric-600' : 'text-mist-500')} aria-hidden="true" />}
        {variant === 'bar' ? (
          <span className="min-w-0 flex-1">
            <span className="block text-[0.8125rem] leading-none font-semibold text-navy-900" aria-hidden="true">
              {label}
            </span>
            <span className={cn('mt-1.5 block truncate leading-6', selected?.value ? 'text-navy-900' : 'text-mist-500')}>{text}</span>
          </span>
        ) : (
          <span className={cn('min-w-0 flex-1 truncate', !selected && 'text-mist-500')}>{text}</span>
        )}
        <ChevronDown className={cn('size-4 shrink-0 text-mist-500 transition-transform duration-200', open && 'rotate-180')} aria-hidden="true" />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={`${id}-list`}
          role="listbox"
          aria-labelledby={`${id}-label`}
          onMouseDown={(event) => event.preventDefault()}
          style={{ maxHeight: place.maxHeight }}
          className={cn(
            'absolute z-40 min-w-full animate-pop-in overflow-y-auto overscroll-contain rounded-xl border border-mist-200 bg-white p-1.5 shadow-pop',
            listSide(place),
            align === 'right' ? 'right-0' : 'left-0',
          )}
        >
          {options.map((option, index) => (
            <li
              key={option.value}
              id={`${id}-option-${index}`}
              role="option"
              aria-selected={option.value === value}
              onPointerMove={() => setActive(index)}
              onClick={() => choose(index)}
              className={cn(
                'flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-[0.9375rem] whitespace-nowrap text-navy-900',
                index === active && 'bg-mist-100',
              )}
            >
              <span className={cn('flex-1', option.value === value && 'font-semibold')}>{option.label}</span>
              {option.hint && <span className="text-sm text-mist-500">{option.hint}</span>}
              {option.value === value && <Check className="size-4 text-electric-600" aria-hidden="true" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
