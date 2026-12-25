import { useState } from 'react';
import { Bookmark } from 'lucide-react';
import { buttonClasses } from '@/components/ui/buttonClasses.js';
import { useActivity } from '@/context/ActivityContext.jsx';
import { cn } from '@/lib/cn.js';

/** Saves or unsaves a job. `labelled` shows the words next to the bookmark. */
export default function SaveButton({ job, labelled = false, size = 'md', className }) {
  const { savedIds, toggleSave } = useActivity();
  const [justSaved, setJustSaved] = useState(false);
  const saved = savedIds.has(job.id);

  const onClick = () => {
    setJustSaved(!saved);
    toggleSave(job);
  };

  const icon = (
    <Bookmark
      className={cn('size-5 transition-colors', saved ? 'fill-electric-600 text-electric-600' : 'text-mist-500', saved && justSaved && 'save-pop')}
      aria-hidden="true"
    />
  );

  if (labelled) {
    return (
      <button type="button" aria-pressed={saved} onClick={onClick} className={buttonClasses({ variant: 'outline', size, className })}>
        {icon}
        {saved ? 'Saved' : 'Save Job'}
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`${saved ? 'Remove from saved jobs' : 'Save job'}: ${job.title}`}
      title={saved ? 'Remove from saved jobs' : 'Save job'}
      onClick={onClick}
      className={cn('relative z-10 grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-electric-50', className)}
    >
      {icon}
    </button>
  );
}
