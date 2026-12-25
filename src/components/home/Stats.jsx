import Button from '@/components/ui/Button.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import { STATS } from '@/data/stats.js';

const number = new Intl.NumberFormat('en-US');

const FIGURES = [
  { value: STATS.jobs, label: 'available jobs', detail: `${STATS.newThisWeek} were posted in the last seven days` },
  { value: STATS.companies, label: 'companies hiring', detail: `In ${STATS.cities} cities, and ${STATS.remote} jobs are remote` },
  { value: STATS.seekers, label: 'job seekers', detail: `About ${STATS.seekersPerJob} have applied for each open job` },
];

export default function Stats() {
  const { user } = useAuth();
  return (
    <section className="bg-electric-600 text-white">
      <div className="shell py-16 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <h2 className="type-section max-w-lg text-white">What is on CareerHub right now</h2>
          <Button to={user ? '/dashboard' : '/register'} variant="white" size="lg">
            {user ? 'Open your dashboard' : 'Create your free profile'}
          </Button>
        </div>
        <dl className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8 lg:mt-16">
          {FIGURES.map((figure) => (
            <div key={figure.label} className="flex flex-col border-t-2 border-white/30 pt-5">
              <dt className="order-2 mt-3 text-lg font-bold">{figure.label.replace(/^./, (letter) => letter.toUpperCase())}</dt>
              <dd className="order-1 text-[clamp(3.5rem,2.2rem+5vw,6rem)] leading-[0.9] font-bold tracking-[-0.05em] font-stretch-[116%]">
                {number.format(figure.value)}
              </dd>
              <dd className="order-3 mt-0.5 text-electric-100">{figure.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
