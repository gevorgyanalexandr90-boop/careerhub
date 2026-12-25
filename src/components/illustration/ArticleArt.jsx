// Cover pictures for the career advice articles, drawn in a 200 x 120 box
// with the same shapes and colours as the office windows.
import { cn } from '@/lib/cn.js';
import { BLUE, BLUE_2, BLUE_3, INK, INK_2, LEAF, LOOKS, PAPER } from './palette.js';
import { PersonFront, Plant } from './people.jsx';

const CORAL = '#ff8d72';

function Resume() {
  return (
    <>
      <rect width="200" height="120" fill={BLUE} />
      <path d="M0 96H200V120H0Z" fill="#0c3dcc" />
      <g transform="rotate(-6 92 66)">
        <rect x="52" y="16" width="76" height="102" rx="4" fill="#0b3bc4" opacity="0.5" transform="translate(5 5)" />
        <rect x="52" y="16" width="76" height="102" rx="4" fill={PAPER} />
        <circle cx="69" cy="33" r="8" fill={CORAL} />
        <rect x="83" y="27" width="34" height="5" rx="2.500" fill={INK} />
        <rect x="83" y="36" width="24" height="3.600" rx="1.800" fill={BLUE_2} />
        <rect x="58" y="49" width="64" height="21" rx="3" fill="#dce6ff" />
        <path d="M63 55H112M63 60H117M63 65H98" stroke={BLUE} strokeWidth="2.600" strokeLinecap="round" />
        <path d="M61 78H92M61 84H117M61 90H110M61 98H88M61 104H114" stroke={BLUE_3} strokeWidth="2.600" strokeLinecap="round" />
      </g>
      <g transform="translate(140 62)">
        <circle r="22" fill={BLUE_3} opacity="0.350" />
        <circle r="22" fill="none" stroke={INK} strokeWidth="6" />
        <path d="M16 16L33 33" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        <path d="M-12 -7A14 14 0 0 1 -2 -14" fill="none" stroke={PAPER} strokeWidth="3" strokeLinecap="round" />
      </g>
    </>
  );
}

function Salary() {
  return (
    <>
      <rect width="200" height="120" fill="#dce6ff" />
      <path d="M0 92H200V120H0Z" fill={BLUE_3} />
      <path d="M97 40H103V92H97Z" fill={INK} />
      <path d="M78 92H122V97H78Z" fill={INK} />
      <circle cx="100" cy="36" r="6" fill={INK} />
      <path d="M46 46L154 28" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <path d="M46 46L30 76H62ZM154 28L138 58H170Z" fill="none" stroke={INK_2} strokeWidth="2" />
      <path d="M26 76H66C66 86 57 90 46 90C35 90 26 86 26 76Z" fill={BLUE} />
      <path d="M134 58H174C174 68 165 72 154 72C143 72 134 68 134 58Z" fill={BLUE} />
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse key={i} cx={46} cy={73 - i * 4.5} rx="12" ry="4" fill={i % 2 ? PAPER : CORAL} />
      ))}
      <g transform="translate(154 50)">
        <rect x="-12" y="-10" width="24" height="17" rx="2" fill={PAPER} />
        <path d="M0 -8.500V5.500M3.800 -4.200C3.200 -7 -3.800 -7 -3.800 -4C-3.800 -1 3.800 -2 3.800 1.200C3.800 4.400 -3.400 4.200 -3.800 1.400" stroke={BLUE} strokeWidth="1.800" fill="none" strokeLinecap="round" />
      </g>
    </>
  );
}

function Interview() {
  return (
    <>
      <rect width="200" height="120" fill={INK} />
      <rect x="70" y="0" width="60" height="58" fill="#152a63" />
      <path d="M100 0V58M70 29H130" stroke={INK} strokeWidth="3" />
      <circle cx="117" cy="14" r="7" fill={BLUE_3} />
      <rect y="100" width="200" height="20" fill="#152a63" />
      <PersonFront x={48} y={72} look={LOOKS[2]} scale={1.5} />
      <PersonFront x={152} y={72} look={LOOKS[1]} scale={1.5} />
      <rect x="76" y="86" width="48" height="5" rx="2.500" fill={BLUE_2} />
      <path d="M97 91H103V112H97Z" fill={BLUE_2} />
      <rect x="82" y="76" width="8" height="10" rx="1.500" fill={CORAL} />
      <rect x="110" y="76" width="8" height="10" rx="1.500" fill={PAPER} />
      <path d="M70 22H92C95 22 97 24 97 27V35C97 38 95 40 92 40H82L75 46V40H70C67 40 65 38 65 35V27C65 24 67 22 70 22Z" fill={BLUE} />
      <path d="M72 28.500H90M72 34H84" stroke={PAPER} strokeWidth="2.400" strokeLinecap="round" />
    </>
  );
}

function Ladder() {
  return (
    <>
      <rect width="200" height="120" fill="#bacdff" />
      <rect x="0" y="52" width="66" height="68" fill={INK} />
      <rect x="122" y="22" width="78" height="98" fill={BLUE} />
      <g fill={BLUE_2}>
        <rect x="10" y="64" width="13" height="12" rx="2" />
        <rect x="29" y="64" width="13" height="12" rx="2" />
        <rect x="48" y="64" width="13" height="12" rx="2" />
        <rect x="10" y="84" width="13" height="12" rx="2" />
        <rect x="48" y="84" width="13" height="12" rx="2" />
      </g>
      <g fill={PAPER}>
        <rect x="134" y="36" width="15" height="14" rx="2" />
        <rect x="156" y="36" width="15" height="14" rx="2" />
        <rect x="178" y="36" width="15" height="14" rx="2" />
        <rect x="134" y="60" width="15" height="14" rx="2" opacity="0.500" />
        <rect x="156" y="60" width="15" height="14" rx="2" />
        <rect x="178" y="60" width="15" height="14" rx="2" opacity="0.500" />
        <rect x="134" y="84" width="15" height="14" rx="2" />
        <rect x="156" y="84" width="15" height="14" rx="2" opacity="0.500" />
        <rect x="178" y="84" width="15" height="14" rx="2" />
      </g>
      <g stroke={PAPER} strokeLinecap="round">
        <path d="M52 52L128 14M58 60L134 22" strokeWidth="3.600" />
        <path d="M61 47.500L67 55.500M73 41.500L79 49.500M85 35.500L91 43.500M97 29.500L103 37.500M109 23.500L115 31.500" strokeWidth="3" />
      </g>
      <g transform="translate(91 11.500) scale(0.740)">
        <path d="M-3 18L-9 32M3 18L10 28" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <path d="M-9 20C-9 8 -5 4 0 4C5 4 9 8 9 20Z" fill={CORAL} />
        <path d="M7 9L17 14" stroke={CORAL} strokeWidth="5" strokeLinecap="round" />
        <circle cx="0" cy="-3" r="6.500" fill="#8a5638" />
        <path d="M-7 -4C-7 -13 7 -13 7 -4C3 -8 -3 -8 -7 -4Z" fill={INK} />
        <rect x="-20" y="16" width="13" height="10" rx="2" fill={INK_2} />
      </g>
      <path d="M180 22V8L194 12L180 16" fill={CORAL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </>
  );
}

function Remote() {
  return (
    <>
      <rect width="200" height="120" fill="#e6edff" />
      <rect x="22" y="12" width="66" height="58" rx="4" fill={BLUE} />
      <circle cx="70" cy="30" r="8" fill={PAPER} />
      <path d="M22 60L42 38L56 54L66 44L88 66V66C88 68 86 70 84 70H26C24 70 22 68 22 66Z" fill={INK_2} />
      <path d="M55 12V70" stroke={PAPER} strokeWidth="3" />
      <rect x="18" y="70" width="74" height="5" rx="2" fill={PAPER} />
      <PersonFront x={142} y={66} look={LOOKS[3]} scale={1.45} />
      <rect y="94" width="200" height="26" fill={BLUE_3} />
      <rect y="92" width="200" height="4" fill={PAPER} />
      <path d="M112 93L118 66H166L172 93Z" fill={INK} />
      <circle cx="142" cy="79" r="3" fill={BLUE_2} />
      <rect x="106" y="91" width="72" height="4" rx="2" fill={INK_2} />
      <g transform="translate(52 92)">
        <path d="M-17 0C-19 -13 -9 -18 0 -17C9 -18 17 -12 16 0Z" fill={CORAL} />
        <circle cx="13" cy="-14" r="8" fill={CORAL} />
        <path d="M6.500 -18L7 -26L12 -21ZM20 -18L19 -26L14 -21Z" fill={CORAL} />
        <path d="M-15 -3C-26 -2 -28 -12 -23 -15" fill="none" stroke={CORAL} strokeWidth="4" strokeLinecap="round" />
        <path d="M9.500 -14.500H11.500M15 -14.500H17" stroke={INK} strokeWidth="1.600" strokeLinecap="round" />
      </g>
      <Plant x="186" y="83" scale="1.200" pot={INK} />
    </>
  );
}

function Letter() {
  return (
    <>
      <rect width="200" height="120" fill="#f3f6ff" />
      <rect y="84" width="200" height="36" fill="#dce6ff" />
      <path d="M46 52L100 18L154 52V104C154 107 152 108 150 108H50C48 108 46 107 46 104Z" fill="#0c3dcc" />
      <rect x="58" y="10" width="84" height="80" rx="3" fill={PAPER} stroke="#dce6ff" strokeWidth="1.500" />
      <path d="M68 24H96M68 34H131M68 41H126M68 48H131M68 55H112" stroke={BLUE_2} strokeWidth="3" strokeLinecap="round" />
      <path d="M46 54L94 82C98 84.500 102 84.500 106 82L154 54V104C154 107 152 108 150 108H50C48 108 46 107 46 104Z" fill={BLUE} />
      <path d="M47 106L88 78M153 106L112 78" stroke="#0c3dcc" strokeWidth="2.400" strokeLinecap="round" />
      <circle cx="150" cy="34" r="15" fill={CORAL} />
      <path d="M143.500 34.500L148.500 39.500L157 30" fill="none" stroke={PAPER} strokeWidth="3.600" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function First() {
  return (
    <>
      <rect width="200" height="120" fill={BLUE_2} />
      <rect y="102" width="200" height="18" fill="#dce6ff" />
      <rect x="104" y="14" width="78" height="88" fill={INK} />
      <rect x="112" y="22" width="29" height="80" fill={BLUE} />
      <rect x="145" y="22" width="29" height="80" fill={BLUE} />
      <path d="M116 28H137V66H116ZM149 28H170V66H149Z" fill="#dce6ff" />
      <rect x="135" y="72" width="3" height="14" rx="1.500" fill={PAPER} />
      <rect x="148" y="72" width="3" height="14" rx="1.500" fill={PAPER} />
      <path d="M98 14H188L182 4H104Z" fill={PAPER} />
      <g transform="translate(62 54)">
        <path d="M-5 32L-8 50M6 32L9 50" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <path d="M-15 34C-15 13 -9 6 0 6C9 6 15 13 15 34Z" fill={PAPER} />
        <path d="M-18 14C-22 14 -23 18 -23 24V32C-23 35 -21 36 -18 36H-8C-6 36 -5 35 -5 32V18C-5 13 -10 11 -18 14Z" fill={CORAL} />
        <path d="M12 14C18 18 22 14 26 6" fill="none" stroke={PAPER} strokeWidth="7" strokeLinecap="round" />
        <circle cx="27" cy="3" r="4" fill="#e8b08a" />
        <rect x="-4" y="-2" width="8" height="10" fill="#e8b08a" />
        <circle cx="1" cy="-10" r="10" fill="#e8b08a" />
        <path d="M-10 -8C-13 -24 10 -26 11 -12C6 -16 0 -17 -4 -14C-5 -10 -7 -8 -10 -8Z" fill={INK} />
      </g>
      <path d="M26 102C16 96 16 84 24 80C22 90 26 94 26 102Z" fill={LEAF} />
      <path d="M26 102C32 94 32 82 40 78C42 90 36 98 26 102Z" fill="#23806a" />
    </>
  );
}

function Week() {
  const days = [0, 1, 2, 3, 4];
  return (
    <>
      <rect width="200" height="120" fill={INK_2} />
      <rect x="30" y="20" width="140" height="86" rx="7" fill={PAPER} />
      <path d="M30 27C30 23 33 20 37 20H163C167 20 170 23 170 27V42H30Z" fill={BLUE} />
      <path d="M58 13V27M142 13V27" stroke={PAPER} strokeWidth="5" strokeLinecap="round" />
      {days.map((day) => (
        <g key={day}>
          <rect x={39 + day * 25} y="51" width="21" height="20" rx="3" fill={day === 0 ? BLUE : day === 2 ? CORAL : '#dce6ff'} />
          <rect x={39 + day * 25} y="77" width="21" height="20" rx="3" fill="#eef3ff" />
        </g>
      ))}
      <path d="M44.500 61L48.500 65L55 57" fill="none" stroke={PAPER} strokeWidth="2.800" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(163 88)">
        <circle r="21" fill={INK} />
        <circle r="16" fill={PAPER} />
        <path d="M0 -10V0L7 5" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

const ART = { resume: Resume, salary: Salary, interview: Interview, ladder: Ladder, remote: Remote, letter: Letter, first: First, week: Week };

export default function ArticleArt({ name, className }) {
  const Art = ART[name] ?? Resume;
  return (
    <svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" className={cn('block h-auto w-full', className)} aria-hidden="true">
      <Art />
    </svg>
  );
}
