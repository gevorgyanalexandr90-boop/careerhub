import WindowScene from '@/components/illustration/WindowScene.jsx';
import { cn } from '@/lib/cn.js';

/** An empty office with the light off, plus one clear thing to do next. */
export default function EmptyState({ scene = 'engineering', variant = 0, title, children, actions, className }) {
  return (
    <div className={cn('flex flex-col items-center rounded-2xl border border-mist-200 bg-white px-6 py-12 text-center sm:py-16', className)}>
      <div className="w-36 overflow-hidden rounded-xl">
        <WindowScene category={scene} variant={variant} lit={false} blind={0.25} />
      </div>
      <h2 className="mt-6 text-xl font-bold tracking-[-0.02em] wrap-anywhere font-stretch-[106%]">{title}</h2>
      <div className="mt-2 max-w-md text-mist-600">{children}</div>
      {actions && <div className="mt-6 flex flex-wrap justify-center gap-3">{actions}</div>}
    </div>
  );
}
