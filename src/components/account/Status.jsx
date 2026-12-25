import { CircleX, Eye, PartyPopper, Send, Undo2, Video } from 'lucide-react';
import { isActive, reachedStage, STAGES, STATUS } from '@/lib/applications.js';
import { cn } from '@/lib/cn.js';

const LOOK = {
  submitted: { icon: Send, style: 'bg-electric-50 text-electric-700' },
  review: { icon: Eye, style: 'bg-warn-50 text-warn-700' },
  interview: { icon: Video, style: 'bg-electric-600 text-white' },
  offer: { icon: PartyPopper, style: 'bg-good-50 text-good-700' },
  closed: { icon: CircleX, style: 'bg-mist-200 text-mist-700' },
  withdrawn: { icon: Undo2, style: 'bg-mist-200 text-mist-700' },
};

export function StatusBadge({ status, className }) {
  const { icon: Icon, style } = LOOK[status];
  return (
    <span className={cn('inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-sm font-semibold whitespace-nowrap', style, className)}>
      <Icon className="size-3.5" strokeWidth={2.4} aria-hidden="true" />
      {STATUS[status].label}
    </span>
  );
}

/** Four small windows. One more lights up with every step an application takes. */
export function StageTrack({ application, labels = false, className }) {
  const reached = reachedStage(application);
  const active = isActive(application);
  return (
    <ol className={cn('grid grid-cols-4', labels ? 'gap-2' : 'w-24 gap-1', className)} aria-label={`Step ${reached + 1} of ${STAGES.length}: ${STAGES[reached].label}`}>
      {STAGES.map((stage, index) => {
        const on = index <= reached;
        return (
          <li key={stage.id}>
            <span className={cn('block rounded-[3px] transition-colors duration-300', labels ? 'h-2.5' : 'h-2', on ? (active ? 'bg-electric-600' : 'bg-mist-400') : 'bg-mist-200')} />
            {labels && <span className={cn('mt-1.5 block text-sm leading-tight', on ? 'font-semibold text-navy-900' : 'text-mist-500')}>{stage.label}</span>}
          </li>
        );
      })}
    </ol>
  );
}
