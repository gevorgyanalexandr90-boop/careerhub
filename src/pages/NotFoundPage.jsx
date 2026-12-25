import WindowScene from '@/components/illustration/WindowScene.jsx';
import Button from '@/components/ui/Button.jsx';
import { useDocumentTitle } from '@/hooks/useDocumentTitle.js';
import { cn } from '@/lib/cn.js';

const WINDOWS = ['finance', 'design', 'operations', 'support', 'data', 'marketing', 'engineering', 'people', 'education'];

export default function NotFoundPage({ title = 'Nobody works at this address', action = { to: '/', label: 'Go to the homepage' }, children }) {
  useDocumentTitle('Page not found');
  return (
    <section className="shell grid items-center gap-12 py-16 md:grid-cols-2 lg:py-24">
      <div>
        <h1 className="type-page">{title}</h1>
        <p className="mt-4 max-w-md text-lg">{children ?? 'The page has moved or the link is missing a few letters. The rest of the building is open.'}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to={action.to} size="lg">
            {action.label}
          </Button>
          {action.to !== '/jobs' && (
            <Button to="/jobs" variant="outline" size="lg">
              Find jobs
            </Button>
          )}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 rounded-3xl bg-navy-900 p-6 sm:gap-5 sm:p-8" aria-hidden="true">
        {WINDOWS.map((category, index) => (
          <div key={category} className={cn('rounded-lg', index === 4 && 'shadow-[0_0_0_4px_#ffffff]')}>
            <WindowScene category={category} variant={index} lit={index === 4} />
          </div>
        ))}
      </div>
    </section>
  );
}
