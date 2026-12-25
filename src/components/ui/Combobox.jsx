import { useCallback, useId, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { useDismiss } from '@/hooks/useDismiss.js';
import { cn } from '@/lib/cn.js';
import { LIST_BELOW, listSide, placeList } from '@/lib/placement.js';

const BOXES = {
  field:
    'flex h-12 items-center gap-2.5 rounded-[0.625rem] border border-mist-300 bg-white px-3.5 transition-[border-color,box-shadow] focus-within:border-electric-500 focus-within:ring-4 focus-within:ring-electric-500/12 hover:border-mist-400',
  bar: 'flex h-14.5 items-center gap-3 rounded-xl px-4 transition-colors sm:h-16 focus-within:bg-mist-100 hover:bg-mist-100',
};

/**
 * A text field with suggestions. Free text is always allowed.
 * `suggestions` is a list of { label, hint? } worked out by the parent.
 */
export default function Combobox({
  id: givenId,
  label,
  labelHidden = false,
  value,
  onChange,
  onPick,
  onSubmit,
  suggestions,
  placeholder,
  icon: Icon,
  variant = 'field',
  className,
}) {
  const autoId = useId();
  const id = givenId ?? autoId;
  const bar = variant === 'bar';
  const rootRef = useRef(null);
  const inputRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [place, setPlace] = useState(LIST_BELOW);
  const expanded = open && suggestions.length > 0;

  const show = () => {
    if (!expanded) setPlace(placeList(rootRef.current));
    setOpen(true);
  };

  const close = useCallback(() => {
    setOpen(false);
    setActive(-1);
  }, []);
  useDismiss(rootRef, expanded, close);

  const pick = (item) => {
    onChange(item.label);
    onPick?.(item);
    close();
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!expanded) {
        show();
        return;
      }
      const last = suggestions.length - 1;
      setActive((index) => {
        if (event.key === 'ArrowDown') return index >= last ? 0 : index + 1;
        return index <= 0 ? last : index - 1;
      });
    } else if (event.key === 'Enter') {
      if (expanded && suggestions[active]) {
        event.preventDefault();
        pick(suggestions[active]);
      } else if (onSubmit) {
        event.preventDefault();
        close();
        onSubmit();
      }
    } else if (event.key === 'Tab' || event.key === 'Escape') close();
  };

  const input = (
    <input
      ref={inputRef}
      id={id}
      type="text"
      role="combobox"
      autoComplete="off"
      aria-expanded={expanded}
      aria-controls={`${id}-list`}
      aria-autocomplete="list"
      aria-activedescendant={expanded && active >= 0 ? `${id}-option-${active}` : undefined}
      value={value}
      placeholder={placeholder}
      onChange={(event) => {
        onChange(event.target.value);
        show();
        setActive(-1);
      }}
      onFocus={show}
      onClick={show}
      onKeyDown={onKeyDown}
      className={cn('min-w-0 truncate bg-transparent text-base text-navy-900 outline-none', bar ? 'mt-1 block h-6 w-full' : 'h-full flex-1')}
    />
  );

  return (
    <div
      ref={rootRef}
      className={cn('relative', className)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      {!bar && (
        <label htmlFor={id} className={labelHidden ? 'sr-only' : 'mb-1.5 block text-[0.9375rem] font-semibold text-navy-900'}>
          {label}
        </label>
      )}
      <div className={BOXES[variant]}>
        {Icon && <Icon className={cn('shrink-0', bar ? 'size-5 text-electric-600' : 'size-4.5 text-mist-500')} aria-hidden="true" />}
        {bar ? (
          <div className="min-w-0 flex-1">
            <label htmlFor={id} className="block text-[0.8125rem] leading-none font-semibold text-navy-900">
              {label}
            </label>
            {input}
          </div>
        ) : (
          input
        )}
        {value && (
          <button
            type="button"
            aria-label={`Clear ${label.toLowerCase()}`}
            onClick={() => {
              onChange('');
              onPick?.(null);
              inputRef.current?.focus();
            }}
            className="-mr-2.5 -ml-2 grid size-9 shrink-0 place-items-center rounded-lg text-mist-500 hover:bg-mist-200 hover:text-navy-900"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <ul
        id={`${id}-list`}
        role="listbox"
        aria-label={`${label} suggestions`}
        hidden={!expanded}
        onMouseDown={(event) => event.preventDefault()}
        style={{ maxHeight: place.maxHeight }}
        className={cn(
          'absolute left-0 z-40 w-104 max-w-[calc(100vw-3rem)] min-w-full animate-pop-in overflow-y-auto overscroll-contain rounded-xl border border-mist-200 bg-white p-1.5 shadow-pop',
          listSide(place),
        )}
      >
        {suggestions.map((item, index) => (
          <li
            key={`${item.hint}-${item.label}`}
            id={`${id}-option-${index}`}
            role="option"
            aria-selected={index === active}
            onPointerMove={() => setActive(index)}
            onClick={() => pick(item)}
            className={cn(
              'flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-[0.9375rem] text-navy-900',
              index === active && 'bg-mist-100',
            )}
          >
            <span className="min-w-0 flex-1 truncate">{item.label}</span>
            {item.hint && <span className="shrink-0 text-sm text-mist-500">{item.hint}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
