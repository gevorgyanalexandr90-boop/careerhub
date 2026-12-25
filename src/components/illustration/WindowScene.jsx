import { memo, useId } from 'react';
import { SCENES } from './scenes.jsx';
import { LOOKS } from './palette.js';

const WALLS = ['#e6edff', '#d3dfff', '#f3f6ff', '#c4d4ff'];

/**
 * A single office window. `lit` turns the light on or off with a short fade.
 * `variant` picks the people, wall tone and blind so repeats never look copied.
 */
function WindowScene({ category, lit = true, variant = 0, blind = 0, className = '' }) {
  const clip = useId();
  const Scene = SCENES[category] ?? SCENES.engineering;
  const look = LOOKS[variant % LOOKS.length];
  const second = LOOKS[(variant + 3) % LOOKS.length];
  const slats = Math.round((blind * 96) / 5);

  return (
    <svg viewBox="0 0 120 96" className={`block h-auto w-full ${className}`} aria-hidden="true" data-lit={lit}>
      <defs>
        <clipPath id={clip}>
          <rect width="120" height="96" rx="7" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="120" height="96" fill={WALLS[variant % WALLS.length]} />
        <Scene look={look} second={second} />
        {slats > 0 && (
          <g>
            <rect width="120" height={slats * 5} fill="#ffffff" opacity="0.920" />
            {Array.from({ length: slats }, (_, i) => (
              <rect key={i} y={i * 5 + 4} width="120" height="1" fill="#8badff" opacity="0.600" />
            ))}
            <rect y={slats * 5} width="120" height="2" fill="#2b4180" />
          </g>
        )}
        <rect width="120" height="3" fill="#0b1a3e" opacity="0.140" />
        <rect className="window-dark" width="120" height="96" fill="#0f2152" />
        <path className="window-shine" d="M72 0H96L48 96H24Z" fill="#ffffff" />
      </g>
    </svg>
  );
}

export default memo(WindowScene);
