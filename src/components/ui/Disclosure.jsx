import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn.js';

/** A heading that opens and closes the content below it. */
export default function Disclosure({ title, children, defaultOpen = false, as: Heading = 'h3', className, buttonClassName }) {
  const id = useId();
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={className}>
      <Heading>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((value) => !value)}
          className={cn('flex w-full items-center justify-between gap-4 rounded-lg text-left font-semibold text-navy-900', buttonClassName)}
        >
          {title}
          <ChevronDown className={cn('size-4.5 shrink-0 text-mist-500 transition-transform duration-200', open && 'rotate-180')} aria-hidden="true" />
        </button>
      </Heading>
      <div id={id} inert={!open} className={cn('grid transition-[grid-template-rows] duration-250 ease-soft', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
        <div className="-mx-1 min-h-0 overflow-hidden px-1">{children}</div>
      </div>
    </div>
  );
}
