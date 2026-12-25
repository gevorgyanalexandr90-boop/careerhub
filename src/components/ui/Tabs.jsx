import { useRef } from 'react';
import { cn } from '@/lib/cn.js';

/** Horizontal tabs with arrow-key support. `tabs` is a list of { id, label, count? }. */
export default function Tabs({ tabs, value, onChange, label, panelId, className }) {
  const listRef = useRef(null);

  const onKeyDown = (event) => {
    const index = tabs.findIndex((tab) => tab.id === value);
    const last = tabs.length - 1;
    const target = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    onChange(tabs[target].id);
    listRef.current.children[target].focus();
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={cn('scroll-row flex gap-1 rounded-xl bg-mist-100 p-1', className)}
    >
      {tabs.map((tab) => {
        const selected = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`${panelId}-tab-${tab.id}`}
            aria-selected={selected}
            aria-controls={panelId}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.id)}
            className={cn(
              'flex h-10 shrink-0 items-center gap-2 rounded-lg px-4 text-[0.9375rem] font-semibold whitespace-nowrap transition-[background-color,color,box-shadow] duration-150 pointer-coarse:h-11',
              selected ? 'bg-white text-navy-900 shadow-card' : 'text-mist-600 hover:text-navy-900',
            )}
          >
            {tab.label}
            {tab.count !== undefined && <span className={cn('text-sm font-medium', selected ? 'text-electric-600' : 'text-mist-500')}>{tab.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
