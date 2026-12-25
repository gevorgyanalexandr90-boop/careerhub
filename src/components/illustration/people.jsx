// Small flat figures used inside the window scenes. Every figure is drawn
// around its own origin (the base of the neck) and placed with x and y.
import { BLUE, INK, INK_2, LEAF, PAPER } from './palette.js';

function HairBack({ style, fill }) {
  if (style === 'long') {
    return <path d="M-10 -14C-10 -25 10 -25 10 -14L11 4C6 6 -6 6 -11 4Z" fill={fill} />;
  }
  if (style === 'curls') {
    return (
      <g fill={fill}>
        <circle cx="-8" cy="-14" r="5.4" />
        <circle cx="8" cy="-14" r="5.4" />
        <circle cx="-5" cy="-20" r="5.6" />
        <circle cx="5" cy="-20" r="5.6" />
        <circle cx="0" cy="-22" r="5.4" />
      </g>
    );
  }
  if (style === 'bun') return <circle cx="0" cy="-25" r="4.6" fill={fill} />;
  return null;
}

function HairFront({ style, fill }) {
  if (style === 'long') return <path d="M-8.4 -12C-8 -21 8 -21 8.4 -12C4 -17 -2 -17 -8.4 -12Z" fill={fill} />;
  if (style === 'side') return <path d="M-8.6 -11C-10 -23 9 -24 8.8 -11C6 -17 0 -18 -8.6 -11Z" fill={fill} />;
  if (style === 'curls') return <path d="M-7.6 -14C-6 -20 6 -20 7.6 -14C3 -17 -3 -17 -7.6 -14Z" fill={fill} />;
  return <path d="M-8.4 -11C-10 -22.500 10 -22.500 8.400 -11C7 -15.500 4 -17 0 -16.800C-4 -17 -7 -15.500 -8.400 -11Z" fill={fill} />;
}

/** Facing the viewer. `coat` adds an open lab coat, `headset` a headset. */
export function PersonFront({ x, y, scale = 1, look, coat, headset, glasses, helmet, flip }) {
  const { skin, hair, shirt, style } = look;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      {!helmet && <HairBack style={style} fill={hair} />}
      <path d="M-21 34C-21 14 -14 6 -5 4L5 4C14 6 21 14 21 34Z" fill={coat ? PAPER : shirt} />
      {coat && <path d="M-5 4L0 17L5 4L2.600 34L-2.600 34Z" fill={BLUE} />}
      {coat && (
        <path d="M-7 5C-8 14 -5 17 -2 19M7 5C8 13 7 16 7 20" fill="none" stroke={INK_2} strokeWidth="1.600" strokeLinecap="round" />
      )}
      <path d="M-4 -4H4V4C4 8 -4 8 -4 4Z" fill={skin} />
      <path d="M-4 0C-1 2.500 1 2.500 4 0V3.500C1 5 -1 5 -4 3.500Z" fill={INK} opacity="0.160" />
      <ellipse cx="0" cy="-10.500" rx="7.800" ry="9" fill={skin} />
      {helmet ? (
        <>
          <path d="M-9 -13C-9 -25 9 -25 9 -13Z" fill={BLUE} />
          <rect x="-11.500" y="-14" width="23" height="2.800" rx="1.400" fill={INK} />
        </>
      ) : (
        <HairFront style={style} fill={hair} />
      )}
      {glasses && (
        <g fill="none" stroke={INK} strokeWidth="1.200">
          <circle cx="-3.400" cy="-9.500" r="2.500" />
          <circle cx="3.400" cy="-9.500" r="2.500" />
        </g>
      )}
      {headset && (
        <g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round">
          <path d="M-8.600 -9C-9.500 -24 9.500 -24 8.600 -9" />
          <path d="M8 -6C7 -2 4 -1.500 2 -2" strokeWidth="1.400" />
          <rect x="-10.400" y="-12" width="3.600" height="7" rx="1.800" fill={INK} stroke="none" />
          <rect x="6.800" y="-12" width="3.600" height="7" rx="1.800" fill={INK} stroke="none" />
        </g>
      )}
    </g>
  );
}

/** Seen from behind, usually sitting at a desk. */
export function PersonBack({ x, y, scale = 1, look, chair = true }) {
  const { skin, hair, shirt, style } = look;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-20 36C-20 15 -13 7 -5 5L5 5C13 7 20 15 20 36Z" fill={shirt} />
      <path d="M-4 -3H4V6C2 7.500 -2 7.500 -4 6Z" fill={skin} />
      <ellipse cx="-8" cy="-9" rx="1.800" ry="2.600" fill={skin} />
      <ellipse cx="8" cy="-9" rx="1.800" ry="2.600" fill={skin} />
      {style === 'long' ? (
        <path d="M-9 -12C-9 -23 9 -23 9 -12L10 5C5 8 -5 8 -10 5Z" fill={hair} />
      ) : (
        <ellipse cx="0" cy="-11" rx="8.200" ry="9" fill={hair} />
      )}
      {style === 'curls' && <HairBack style="curls" fill={hair} />}
      {style === 'bun' && <circle cx="0" cy="-20" r="4.800" fill={hair} />}
      {chair && <path d="M-14 22C-14 17 -11 15 -7 15H7C11 15 14 17 14 22V40H-14Z" fill={INK} />}
    </g>
  );
}

export function Plant({ x, y, scale = 1, pot = PAPER }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 0C-9 -3 -11 -11 -9 -15C-3 -13 0 -7 0 0Z" fill={LEAF} />
      <path d="M0 0C9 -3 11 -10 9.500 -13C4 -12 0 -7 0 0Z" fill="#23806a" />
      <path d="M0 0C-4 -8 -3 -16 1 -20C5 -15 4 -7 0 0Z" fill={LEAF} />
      <path d="M-5 0H5L4 9H-4Z" fill={pot} />
    </g>
  );
}
