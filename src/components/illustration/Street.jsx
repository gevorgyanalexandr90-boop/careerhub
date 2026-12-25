import { LOOKS } from './palette.js';
import { PersonFront } from './people.jsx';

// [x, baseline, height, colour] for the shelves in the bookshop window.
const BOOK_COLORS = ['#1450f5', '#0b1a3e', '#ffffff', '#ff8d72', '#7fa3ff'];
const BOOKS = [52, 82].flatMap((baseline, shelf) =>
  Array.from({ length: 20 }, (_, i) => [550 + i * 10.6, baseline, 13 + ((i * 5 + shelf * 3) % 4) * 2, BOOK_COLORS[(i * 3 + shelf * 2 + (i % 4)) % 5]]).filter(
    (_, i) => (i + shelf * 4) % 9 !== 6,
  ),
);

/** Rooftop garden, vent and aerial on the lower wing of the building. */
export function Roof({ width }) {
  return (
    <svg viewBox="0 0 240 52" width={width} className="absolute bottom-full left-0 block h-auto" aria-hidden="true">
      <path d="M196 50V8M186 18H206M190 27H202" stroke="#2d4176" strokeWidth="3" strokeLinecap="round" />
      <circle cx="196" cy="6" r="4" fill="#ff8d72" />
      <rect x="112" y="28" width="46" height="24" rx="3" fill="#2d4176" />
      <path d="M119 35H151M119 41H151" stroke="#5285ff" strokeWidth="2" strokeLinecap="round" />
      <circle cx="30" cy="34" r="12" fill="#2f9f7f" />
      <circle cx="47" cy="29" r="15" fill="#23806a" />
      <circle cx="66" cy="35" r="11" fill="#2f9f7f" />
      <rect x="14" y="42" width="66" height="10" rx="2" fill="#bacdff" />
    </svg>
  );
}

/**
 * Ground floor with the entrance, a café and a bookshop. It is wider than any
 * screen needs and simply runs out of view on the right.
 */
export function GroundFloor({ height, left }) {
  return (
    <svg viewBox="0 0 2400 112" height={height} className="absolute bottom-0 block w-auto max-w-none" style={{ left }} aria-hidden="true">
      <rect width="2400" height="112" fill="#07122d" />
      <rect width="2400" height="5" fill="#1d3063" />

      {/* Entrance */}
      <rect x="30" y="22" width="92" height="90" fill="#dce6ff" />
      <rect x="36" y="40" width="37" height="72" fill="#1450f5" />
      <rect x="79" y="40" width="37" height="72" fill="#1450f5" />
      <rect x="41" y="46" width="27" height="50" rx="2" fill="#bacdff" />
      <rect x="84" y="46" width="27" height="50" rx="2" fill="#bacdff" />
      <path d="M41 96V46L58 46L41 72ZM84 96V46H101L84 72Z" fill="#ffffff" opacity="0.450" />
      <rect x="66" y="70" width="3" height="14" rx="1.500" fill="#ffffff" />
      <rect x="83" y="70" width="3" height="14" rx="1.500" fill="#ffffff" />
      <path d="M20 22H132L124 36H28Z" fill="#ffffff" />
      <path d="M34 22H48L45 36H33ZM62 22H76V36H61ZM90 22H104L103 36H90ZM118 22H132L124 36H116Z" fill="#5285ff" />

      {/* Café */}
      <rect x="160" y="20" width="236" height="70" rx="4" fill="#e6edff" />
      <rect x="160" y="78" width="236" height="12" fill="#bacdff" />
      <path d="M196 20V34M246 20V30M296 20V36" stroke="#2d4176" strokeWidth="2" />
      <path d="M186 42A10 10 0 0 1 206 42ZM236 38A10 10 0 0 1 256 38ZM286 44A10 10 0 0 1 306 44Z" fill="#ff8d72" />
      <PersonFront x={214} y={62} look={LOOKS[5]} scale={0.86} />
      <PersonFront x={276} y={62} look={LOOKS[4]} scale={0.86} flip />
      <rect x="228" y="70" width="36" height="4" rx="2" fill="#0b1a3e" />
      <path d="M244 74H248V90H244Z" fill="#0b1a3e" />
      <rect x="234" y="63" width="6" height="7" rx="1" fill="#1450f5" />
      <rect x="253" y="63" width="6" height="7" rx="1" fill="#ffffff" />
      <rect x="322" y="44" width="62" height="34" fill="#2b4180" />
      <rect x="328" y="50" width="22" height="12" rx="1.500" fill="#7fa3ff" />
      <rect x="356" y="50" width="22" height="12" rx="1.500" fill="#ffffff" />
      <path d="M150 90H406V96H150Z" fill="#1d3063" />

      {/* Bookshop */}
      <rect x="530" y="20" width="250" height="70" rx="4" fill="#d3dfff" />
      <rect x="544" y="52" width="222" height="4" fill="#2b4180" />
      <rect x="530" y="82" width="250" height="8" fill="#2b4180" />
      {BOOKS.map(([x, y, height, fill]) => (
        <rect key={`${x}-${y}`} x={x} y={y - height} width="8" height={height} rx="1" fill={fill} />
      ))}
      <path d="M520 20H790L782 32H528Z" fill="#1450f5" />
      <path d="M520 90H790V96H520Z" fill="#1d3063" />

      {/* Bicycle */}
      <g fill="none" stroke="#ffffff" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" transform="translate(424 62)">
        <circle cx="14" cy="34" r="14" stroke="#8badff" />
        <circle cx="60" cy="34" r="14" stroke="#8badff" />
        <path d="M14 34L26 12H50L38 34H14ZM26 12L38 34M50 12L60 34M50 12L47 3H56M22 5H31M26 12L25 5" />
      </g>
    </svg>
  );
}

/** Street tree and lamp that stand to the left of the building. */
export function Pavement({ height, left }) {
  return (
    <svg viewBox="0 0 96 132" height={height} className="absolute bottom-0 block w-auto" style={{ left }} aria-hidden="true">
      <path d="M31 132V84" stroke="#43588a" strokeWidth="5" strokeLinecap="round" />
      <circle cx="31" cy="66" r="22" fill="#2f9f7f" />
      <circle cx="44" cy="54" r="17" fill="#23806a" />
      <circle cx="20" cy="54" r="15" fill="#2f9f7f" />
      <path d="M76 132V44C76 34 90 34 90 44" fill="none" stroke="#0b1a3e" strokeWidth="4" strokeLinecap="round" />
      <path d="M83 46H97L94 54H86Z" fill="#0b1a3e" />
      <path d="M70 132H82" stroke="#0b1a3e" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}
