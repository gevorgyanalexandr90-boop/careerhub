import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import CompanyLogo from '@/components/brand/CompanyLogo.jsx';
import { Pay } from '@/components/jobs/JobFacts.jsx';
import SaveButton from '@/components/jobs/SaveButton.jsx';
import { JOBS } from '@/data/jobs/index.js';
import { useReducedMotion } from '@/hooks/useMediaQuery.js';
import { cn } from '@/lib/cn.js';
import { cityLabel } from '@/lib/places.js';
import { arrangeWindows, hashOf, mixJobs } from './arrangeWindows.js';
import { GroundFloor, Pavement, Roof } from './Street.jsx';
import WindowScene from './WindowScene.jsx';

const ORDER = mixJobs(JOBS, (job) => job.daysAgo <= 7);
const ROTATE_MS = 5000;
const WING_COLUMNS = 2;
const EMPTY_PLAN = { slots: [], open: [], ledges: [], wing: { width: 0, top: 0 }, left: 0, ground: 0, size: 0 };

/** Position of a node inside another one. */
function rectWithin(node, outer) {
  const rect = node.getBoundingClientRect();
  return { left: rect.left - outer.left, right: rect.right - outer.left, top: rect.top - outer.top, bottom: rect.bottom - outer.top };
}

/** Works out how many windows fit and which of them stay clear of `covers`. */
function planWindows({ width, height, covers }) {
  if (!width || !height) return EMPTY_PLAN;

  const wide = height >= 500;
  const left = wide ? 104 : 0;
  const ground = wide ? 104 : 0;
  const size = wide ? Math.min(118, Math.max(92, (width - left) / 6.1)) : Math.min(104, Math.max(72, width / 5.1));
  const tall = size * 0.8;
  const gapX = size * 0.2;
  const gapY = size * 0.27;
  const firstX = left + size * 0.26;
  const firstY = size * 0.3;

  const columns = Math.ceil((width - firstX) / (size + gapX));
  const rows = wide ? Math.floor((height - ground - firstY) / (tall + gapY)) : Math.ceil((height - firstY) / (tall + gapY));
  const slots = [];
  const open = [];
  const isClear = (x, y) =>
    x + size <= width - 4 &&
    covers.every((cover) => x + size < cover.left + 6 || x > cover.right - 6 || y + tall < cover.top + 6 || y > cover.bottom - 6);

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      if (row === 0 && column < WING_COLUMNS) continue;
      const x = firstX + column * (size + gapX);
      const y = firstY + row * (tall + gapY);
      if (isClear(x, y)) open.push(slots.length);
      slots.push({ x, y, row, column });
    }
  }

  return {
    slots,
    open,
    size,
    left,
    ground,
    ledges: Array.from({ length: rows }, (_, row) => firstY + row * (tall + gapY) + tall + gapY * 0.56),
    wing: { width: size * 0.26 + WING_COLUMNS * (size + gapX) - gapX / 2, top: firstY + tall + gapY * 0.25 },
  };
}

/**
 * The hero picture: an office block where every window is an open job.
 * `lit` holds the ids of the jobs whose lights are on, best match first. While
 * `searching`, matches are moved into view if they would be out of sight.
 * `frontRef` points to anything that lies over the picture, like a search bar.
 */
export default function JobBuilding({ lit, searching, message, frontRef, className, cardClassName }) {
  const rootRef = useRef(null);
  const cardRef = useRef(null);
  const windowsRef = useRef(null);
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const [box, setBox] = useState({ width: 0, height: 0, covers: [] });
  const [picked, setPicked] = useState({ job: null, lit: null });
  const [paused, setPaused] = useState(false);

  useLayoutEffect(() => {
    const node = rootRef.current;
    const front = frontRef?.current;
    const measure = () => {
      const outer = node.getBoundingClientRect();
      const covers = [cardRef.current, front].filter(Boolean).map((cover) => rectWithin(cover, outer));
      setBox({ width: node.offsetWidth, height: node.offsetHeight, covers });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    if (front) observer.observe(front);
    return () => observer.disconnect();
  }, [frontRef]);

  const plan = useMemo(() => planWindows(box), [box]);
  const jobs = useMemo(
    () => (searching ? arrangeWindows(ORDER, lit, plan.slots.length, plan.open) : ORDER.slice(0, plan.slots.length)),
    [searching, lit, plan],
  );
  const candidates = useMemo(() => {
    const visible = plan.open.map((slot) => jobs[slot]).filter((job) => job && lit.has(job.id));
    if (!searching) return visible;
    const rank = [...lit];
    return visible.sort((a, b) => rank.indexOf(a.id) - rank.indexOf(b.id));
  }, [plan, jobs, lit, searching]);

  // A choice only counts for the search it was made in.
  const active = (picked.lit === lit && picked.job) || candidates[0] || null;

  // Moves on to another lit window every few seconds until someone takes over.
  useEffect(() => {
    if (paused || reducedMotion || candidates.length < 2) return undefined;
    const timer = setInterval(() => {
      if (document.hidden) return;
      setPicked((current) => {
        const index = candidates.indexOf(current.job);
        const step = candidates.length > 6 ? 5 : 1;
        return { job: candidates[(index + step) % candidates.length], lit };
      });
    }, ROTATE_MS);
    return () => clearInterval(timer);
  }, [paused, reducedMotion, candidates, lit]);

  const pick = (job) => setPicked({ job, lit });

  const onKeyDown = (event) => {
    const here = plan.slots[jobs.indexOf(active)];
    const move = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[event.key];
    if (!here || !move) return;
    const target = plan.slots.findIndex((slot) => slot.column === here.column + move[0] && slot.row === here.row + move[1]);
    if (target < 0 || !jobs[target]) return;
    event.preventDefault();
    pick(jobs[target]);
    windowsRef.current.children[target]?.focus({ preventScroll: true });
  };

  const wingRight = plan.left + plan.wing.width;

  return (
    <div
      ref={rootRef}
      className={cn('overflow-hidden', className)}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="absolute inset-y-0 right-0 bg-navy-900" style={{ left: wingRight }} />
      <div className="absolute bottom-0 bg-navy-900" style={{ left: plan.left, width: plan.wing.width + 1, top: plan.wing.top }}>
        <Roof width={plan.wing.width} />
      </div>
      {plan.ledges.map((y, row) => (
        <div key={y} className="absolute right-0 h-0.75 bg-navy-800" style={{ top: y, left: row === 0 ? wingRight : plan.left }} />
      ))}
      {plan.ground > 0 && (
        <>
          <GroundFloor height={plan.ground} left={plan.left} />
          <Pavement height={plan.ground * 1.18} left={plan.left - 100} />
        </>
      )}

      <div ref={windowsRef} role="group" aria-label="Open jobs, one per window. Use the arrow keys to move." onKeyDown={onKeyDown}>
        {plan.slots.map((slot, index) => {
          const job = jobs[index];
          if (!job) return null;
          const isActive = job === active;
          const isLit = isActive || lit.has(job.id);
          const hash = hashOf(job.id);
          return (
            <button
              key={`${slot.row}-${slot.column}`}
              type="button"
              tabIndex={isActive ? 0 : -1}
              aria-label={`${job.title} at ${job.companyName}`}
              onPointerEnter={(event) => event.pointerType === 'mouse' && pick(job)}
              onFocus={() => pick(job)}
              onClick={(event) => {
                // Touch selects first, so the card can be read before opening the job.
                if (event.nativeEvent.pointerType === 'touch') pick(job);
                else navigate(`/jobs/${job.id}`);
              }}
              className={cn(
                'absolute rounded-lg transition-[box-shadow] duration-200 focus-visible:outline-none',
                'after:absolute after:-inset-x-[4%] after:top-full after:mt-[5%] after:h-1 after:rounded-full after:transition-colors after:duration-300',
                isLit ? 'after:bg-electric-300' : 'after:bg-navy-700',
                isActive && 'shadow-[0_0_0_3px_var(--color-navy-900),0_0_0_6px_#ffffff]',
              )}
              style={{ left: slot.x, top: slot.y, width: plan.size }}
            >
              <WindowScene category={job.category} variant={hash % 7} lit={isLit} blind={hash % 5 === 0 ? 0.22 : 0} />
            </button>
          );
        })}
      </div>

      <div ref={cardRef} className={cn('absolute overflow-hidden rounded-2xl bg-white shadow-pop', cardClassName)}>
        <p className="bg-electric-600 px-4 py-2 text-sm font-semibold text-white" aria-live="polite">
          {message}
        </p>
        {active ? (
          <div key={active.id} className="relative flex min-h-34 animate-swap-in flex-col justify-between p-4">
            <div className="flex items-start gap-3">
              <CompanyLogo slug={active.company} />
              <div className="min-w-0 flex-1">
                <p className="leading-snug font-bold tracking-[-0.012em] text-navy-900">
                  <Link
                    to={`/jobs/${active.id}`}
                    className="outline-none after:absolute after:inset-0 after:rounded-b-2xl hover:text-electric-600 focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-electric-500"
                  >
                    {active.title}
                  </Link>
                </p>
                <p className="mt-0.5 truncate text-[0.9375rem] text-mist-600">
                  {active.companyName}, {cityLabel(active)}
                </p>
              </div>
              <SaveButton job={active} className="-mt-2 -mr-2" />
            </div>
            <Pay job={active} className="mt-2 pl-15 text-[0.9375rem]" />
          </div>
        ) : (
          <p className="min-h-34 p-4 text-[0.9375rem]">Every light is off. Try a shorter word, or clear the location.</p>
        )}
      </div>
    </div>
  );
}
