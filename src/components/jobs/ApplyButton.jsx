import { CircleCheck } from 'lucide-react';
import Button from '@/components/ui/Button.jsx';
import { useActivity } from '@/context/ActivityContext.jsx';
import { useApply } from '@/context/ApplyContext.jsx';
import { cn } from '@/lib/cn.js';

/** Opens the application form, or links to the application once it is sent. */
export default function ApplyButton({ job, size = 'md', variant = 'primary', className }) {
  const { applicationFor } = useActivity();
  const openApply = useApply();
  const application = applicationFor(job.id);

  if (application) {
    return (
      <Button to={`/applications?open=${application.id}`} variant="outline" size={size} className={cn('relative z-10', className)}>
        <CircleCheck className="size-4.5 text-good-600" aria-hidden="true" />
        Applied
      </Button>
    );
  }

  return (
    <Button variant={variant} size={size} onClick={() => openApply(job)} className={cn('relative z-10', className)} aria-label={`Apply Now: ${job.title} at ${job.companyName}`}>
      Apply Now
    </Button>
  );
}
