import { Briefcase, Clock, Laptop, MapPin } from 'lucide-react';
import { timeAgo } from '@/lib/dates.js';
import { placeLabel } from '@/lib/places.js';
import { formatPay, payPeriod } from '@/lib/salary.js';
import { cn } from '@/lib/cn.js';

export function Pay({ job, className }) {
  return (
    <p className={cn('whitespace-nowrap', className)}>
      <span className="font-bold text-navy-900">{formatPay(job)}</span> <span className="text-mist-600">{payPeriod(job)}</span>
    </p>
  );
}

function Fact({ icon: Icon, children }) {
  return (
    <li className="flex min-w-0 items-center gap-1.5">
      <Icon className="size-4 shrink-0 text-mist-500" aria-hidden="true" />
      <span className="truncate">{children}</span>
    </li>
  );
}

/** Location, contract and date, each with its icon. */
export default function JobFacts({ job, showDate = true, className }) {
  return (
    <ul className={cn('flex flex-wrap gap-x-4 gap-y-1.5 text-[0.9375rem] text-mist-600', className)}>
      <Fact icon={job.remote ? Laptop : MapPin}>{placeLabel(job)}</Fact>
      <Fact icon={Briefcase}>{job.type}</Fact>
      {showDate && <Fact icon={Clock}>{timeAgo(job.postedAt)}</Fact>}
    </ul>
  );
}
