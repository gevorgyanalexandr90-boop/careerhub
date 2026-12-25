import { jobsInCategory } from '@/data/jobs/index.js';
import { formatMoney, formatPay, medianPay, midpoint, payPeriod } from '@/lib/salary.js';
import { cn } from '@/lib/cn.js';

/**
 * Where this job's pay sits among all open jobs in the same field.
 * Each thin line is another job, placed at the middle of its range.
 */
export default function PayComparison({ job }) {
  const peers = jobsInCategory(job.category);
  const others = peers.filter((peer) => peer.id !== job.id);
  const low = Math.floor(Math.min(...peers.map((peer) => peer.yearly[0])) / 10000) * 10000;
  const high = Math.ceil(Math.max(...peers.map((peer) => peer.yearly[1])) / 10000) * 10000;
  const place = (value) => `${((value - low) / (high - low)) * 100}%`;
  const middle = medianPay(peers);
  const beaten = others.filter((peer) => midpoint(peer.yearly) < midpoint(job.yearly)).length;
  const field = job.categoryName;

  const summary =
    beaten === others.length
      ? `The best-paid of ${peers.length} open ${field} jobs`
      : beaten === 0
        ? `Below the other ${others.length} open ${field} jobs, which often ask for more experience`
        : `More than ${beaten} of the other ${others.length} open ${field} jobs`;

  return (
    <figure>
      <figcaption className="text-[0.9375rem]">{summary}</figcaption>
      <div className="relative mt-9 h-12" role="img" aria-label={`Pay for ${field} jobs runs from ${formatMoney(low)} to ${formatMoney(high)} a year. The middle is ${formatMoney(middle)}. This job pays ${formatMoney(job.yearly[0])} to ${formatMoney(job.yearly[1])}.`}>
        <span className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-mist-200" />
        <span
          className="absolute top-1/2 h-5 -translate-y-1/2 rounded-[4px] bg-electric-600"
          style={{ left: place(job.yearly[0]), width: `calc(${place(job.yearly[1])} - ${place(job.yearly[0])})` }}
        />
        {others.map((peer) => (
          <span key={peer.id} className="group/tick absolute top-0 z-10 flex h-full w-3 -translate-x-1/2 justify-center hover:z-20" style={{ left: place(midpoint(peer.yearly)) }}>
            <span className="my-auto h-7 w-0.5 rounded-full bg-navy-400 shadow-[0_0_0_1.5px_#ffffff] transition-[height,background-color] duration-150 group-hover/tick:h-9 group-hover/tick:bg-navy-900" />
            <span className={cn('pointer-events-none absolute bottom-full mb-0.5 rounded-lg bg-navy-900 px-2.5 py-1.5 text-[0.8125rem] leading-snug whitespace-nowrap text-white opacity-0 transition-opacity group-hover/tick:opacity-100', (midpoint(peer.yearly) - low) / (high - low) > 0.5 ? 'right-0' : 'left-0')}>
              <span className="block font-semibold">{peer.title}</span>
              {formatPay(peer)} {payPeriod(peer)}
            </span>
          </span>
        ))}
        <span className="pointer-events-none absolute -top-5 -translate-x-1/2 text-[0.8125rem] leading-none whitespace-nowrap text-mist-600" style={{ left: `clamp(3.4rem, ${place(middle)}, calc(100% - 3.4rem))` }}>
          Middle {formatMoney(middle)}
        </span>
      </div>
      <p className="flex justify-between text-sm text-mist-600" aria-hidden="true">
        <span>{formatMoney(low)}</span>
        <span>{formatMoney(high)}</span>
      </p>
      <p className="mt-2 text-sm text-mist-600">Each thin line is another open job in this field.</p>
    </figure>
  );
}
