import { cn } from '@/lib/cn.js';

/** White card used across the account pages, with a title and an optional action. */
export default function Panel({ title, action, children, className, id }) {
  return (
    <section id={id} className={cn('scroll-mt-28 rounded-2xl border border-mist-200 bg-white p-5 shadow-card sm:p-6', className)}>
      {title && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <h2 className="text-lg font-bold tracking-[-0.018em] font-stretch-[104%]">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
