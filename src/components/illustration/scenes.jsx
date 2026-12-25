// One small room per job category, drawn in a 120 x 96 box.
// The same rooms appear in the hero building, the category grid and the
// empty states, so a category always looks like itself.
import { BLUE, BLUE_2, BLUE_3, INK, INK_2, PAPER } from './palette.js';
import { PersonBack, PersonFront, Plant } from './people.jsx';

function Desk({ y = 72, top = PAPER, front = '#c9d8ff' }) {
  return (
    <>
      <rect y={y} width="120" height={96 - y} fill={front} />
      <rect y={y} width="120" height="4" fill={top} />
      <rect y={y + 4} width="120" height="2" fill={INK} opacity="0.120" />
    </>
  );
}

function Engineering({ look }) {
  return (
    <>
      <rect x="10" y="16" width="58" height="38" rx="3" fill={INK} />
      <rect x="13" y="19" width="52" height="32" rx="1.500" fill="#152a63" />
      <g>
        <rect x="17" y="24" width="10" height="2.600" rx="1.300" fill={BLUE_2} />
        <rect x="29" y="24" width="18" height="2.600" rx="1.300" fill={PAPER} />
        <rect x="21" y="29.500" width="20" height="2.600" rx="1.300" fill={PAPER} opacity="0.700" />
        <rect x="43" y="29.500" width="9" height="2.600" rx="1.300" fill="#ff8d72" />
        <rect x="21" y="35" width="8" height="2.600" rx="1.300" fill={BLUE_2} />
        <rect x="31" y="35" width="24" height="2.600" rx="1.300" fill={PAPER} opacity="0.700" />
        <rect x="17" y="40.500" width="15" height="2.600" rx="1.300" fill={BLUE_2} />
      </g>
      <rect x="35" y="54" width="8" height="8" fill={INK_2} />
      <rect x="28" y="61" width="22" height="3" rx="1.500" fill={INK_2} />
      <rect x="76" y="10" width="30" height="46" rx="3" fill={INK} />
      <rect x="79" y="13" width="24" height="40" rx="1.500" fill={BLUE} />
      <g fill={PAPER}>
        <rect x="83" y="18" width="16" height="2.600" rx="1.300" />
        <rect x="83" y="23.500" width="10" height="2.600" rx="1.300" opacity="0.700" />
        <rect x="83" y="29" width="14" height="2.600" rx="1.300" opacity="0.700" />
        <rect x="83" y="34.500" width="7" height="2.600" rx="1.300" opacity="0.700" />
        <rect x="83" y="40" width="13" height="2.600" rx="1.300" opacity="0.700" />
      </g>
      <rect x="88" y="56" width="6" height="7" fill={INK_2} />
      <Desk y={63} />
      <Plant x="112" y="54" scale="0.900" />
      <PersonBack x={66} y={64} look={look} />
    </>
  );
}

function Design({ look }) {
  return (
    <>
      <g>
        <rect x="9" y="9" width="13" height="15" rx="1.500" fill={BLUE} />
        <rect x="25" y="9" width="13" height="15" rx="1.500" fill={INK} />
        <rect x="9" y="27" width="13" height="15" rx="1.500" fill="#ff8d72" />
        <rect x="25" y="27" width="13" height="15" rx="1.500" fill={PAPER} />
      </g>
      <path d="M48 16L112 9L115 58L52 64Z" fill={PAPER} />
      <path d="M52 64L115 58L115.300 62L52.300 68Z" fill={INK_2} />
      <path d="M58 53C62 20 92 18 104 45" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
      <path d="M58 53L64 24M104 45L93 20" stroke={INK} strokeWidth="1.200" />
      <circle cx="64" cy="24" r="2.600" fill={PAPER} stroke={INK} strokeWidth="1.400" />
      <circle cx="93" cy="20" r="2.600" fill={PAPER} stroke={INK} strokeWidth="1.400" />
      <rect x="54.500" y="49.500" width="7" height="7" fill={PAPER} stroke={BLUE} strokeWidth="2" />
      <rect x="100.500" y="41.500" width="7" height="7" fill={PAPER} stroke={BLUE} strokeWidth="2" />
      <Desk y={70} />
      <PersonFront x={32} y={64} look={look} glasses />
      <path d="M44 84C52 82 57 74 61 64" fill="none" stroke={look.skin} strokeWidth="5" strokeLinecap="round" />
      <path d="M59 68L66 52" stroke={INK} strokeWidth="2.400" strokeLinecap="round" />
      <g>
        <rect x="88" y="60" width="11" height="11" rx="2" fill={BLUE} />
        <path d="M91 60L89 49M94 60V46M97 60L100 50" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      </g>
    </>
  );
}

function Product({ look }) {
  const note = (x, y, fill) => <rect key={`${x}-${y}`} x={x} y={y} width="15" height="11" rx="1.500" fill={fill} />;
  return (
    <>
      <rect x="10" y="8" width="80" height="56" rx="3" fill={INK_2} />
      <rect x="13" y="11" width="74" height="50" rx="1.500" fill={PAPER} />
      <path d="M37.500 15V57M62.500 15V57" stroke={BLUE_3} strokeWidth="1.500" />
      {note(17, 16, BLUE)}
      {note(17, 30, BLUE_2)}
      {note(17, 44, BLUE_3)}
      {note(42, 16, '#ff8d72')}
      {note(42, 30, BLUE)}
      {note(67, 16, BLUE_2)}
      <rect y="82" width="120" height="14" fill="#c9d8ff" />
      <path d="M86 66C79 58 76 50 75 40" fill="none" stroke={look.shirt === PAPER ? BLUE_2 : look.shirt} strokeWidth="7" strokeLinecap="round" />
      <circle cx="75" cy="38" r="4" fill={look.skin} />
      <PersonBack x={96} y={56} look={look.shirt === PAPER ? { ...look, shirt: BLUE_2 } : look} chair={false} scale={1.1} />
      <Plant x="14" y="78" scale="1.100" pot={INK} />
    </>
  );
}

function Data({ look }) {
  const bars = [14, 22, 17, 29, 35];
  return (
    <>
      <rect x="8" y="9" width="72" height="48" rx="3" fill={INK} />
      {bars.map((h, i) => (
        <rect key={h} x={16 + i * 12} y={50 - h} width="8" height={h} rx="1.500" fill={i === 4 ? PAPER : i % 2 ? BLUE : BLUE_2} />
      ))}
      <path d="M14 34L30 26L42 29L55 17L72 13" fill="none" stroke="#ff8d72" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="90" y="9" width="24" height="66" rx="2.500" fill={INK_2} />
      {[14, 23, 32, 41, 50, 59].map((y, i) => (
        <g key={y}>
          <rect x="93" y={y} width="18" height="6" rx="1.200" fill={INK} />
          <circle cx="97" cy={y + 3} r="1.300" fill={i % 3 === 1 ? PAPER : BLUE_2} />
          <rect x="101" y={y + 2.2} width="7" height="1.600" rx="0.800" fill={BLUE_2} opacity="0.600" />
        </g>
      ))}
      <Desk y={74} />
      <PersonBack x={44} y={66} look={look} />
    </>
  );
}

function Marketing({ look }) {
  return (
    <>
      <rect x="8" y="8" width="54" height="60" rx="2" fill={BLUE} />
      <path d="M20 33H28L47 20V54L28 43H20C17 43 17 33 20 33Z" fill={PAPER} />
      <path d="M24 43L27 55H33L30.500 44Z" fill={BLUE_3} />
      <path d="M51.500 30C54.500 33 54.500 41 51.500 44" fill="none" stroke={PAPER} strokeWidth="2.600" strokeLinecap="round" />
      <rect x="69" y="8" width="20" height="26" rx="1.500" fill={PAPER} />
      <circle cx="79" cy="18" r="5" fill="#ff8d72" />
      <rect x="73" y="27" width="12" height="2.200" rx="1.100" fill={INK} />
      <rect x="95" y="8" width="17" height="26" rx="1.500" fill={INK} />
      <path d="M99 28L103.500 15L108 28Z" fill={BLUE_2} />
      <Desk y={76} />
      <PersonFront x={88} y={62} look={look} />
      <path d="M46 77L50 62H70L66 77Z" fill={INK_2} />
      <rect x="40" y="75.500" width="27" height="2.500" rx="1.200" fill={INK} />
      <Plant x="17" y="67" scale="0.900" pot={INK} />
    </>
  );
}

function Sales({ look }) {
  return (
    <>
      <rect x="58" y="9" width="54" height="38" rx="3" fill={PAPER} />
      <path d="M65 39H106" stroke={BLUE_3} strokeWidth="2" strokeLinecap="round" />
      <path d="M66 35L78 27L87 30L102 16" fill="none" stroke={BLUE} strokeWidth="3.200" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M94 15.500H103V24.500" fill="none" stroke={BLUE} strokeWidth="3.200" strokeLinecap="round" strokeLinejoin="round" />
      <PersonFront x={36} y={52} look={look} scale={1.12} headset />
      <Desk y={76} />
      <rect x="62" y="70" width="20" height="7" rx="2" fill={INK} />
      <path d="M60 68C60 63 84 63 84 68V70H78V68H66V70H60Z" fill={INK} />
      <rect x="93" y="66" width="10" height="11" rx="1.500" fill={BLUE} />
      <path d="M103 69C108 68 108 75 103 74" fill="none" stroke={BLUE} strokeWidth="2" />
      <path d="M96 62C95 60 98 59 97 56M100 62C99 60 102 59 101 56" fill="none" stroke={PAPER} strokeWidth="1.500" strokeLinecap="round" />
    </>
  );
}

function Finance({ look }) {
  const binders = [BLUE, INK, PAPER, BLUE_2, INK_2, BLUE, PAPER, INK, '#ff8d72', BLUE_2, INK_2, BLUE];
  return (
    <>
      {binders.map((fill, i) => (
        <g key={i}>
          <rect x={8 + i * 8.8} y={i % 4 === 2 ? 12 : 9} width="7.400" height={i % 4 === 2 ? 20 : 23} rx="1" fill={fill} />
          <rect x={9.700 + i * 8.800} y="15" width="4" height="7" rx="0.800" fill={fill === PAPER ? BLUE_3 : PAPER} opacity="0.850" />
        </g>
      ))}
      <rect x="5" y="32" width="110" height="3.500" fill={INK_2} />
      <PersonFront x={44} y={62} look={look} glasses />
      <Desk y={76} />
      <rect x="72" y="59" width="15" height="19" rx="2" fill={INK} />
      <rect x="74.500" y="61.500" width="10" height="4.500" rx="0.800" fill={BLUE_3} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect key={`${r}${c}`} x={74.5 + c * 3.6} y={68 + r * 3} width="2.600" height="2" rx="0.500" fill={PAPER} />
        )),
      )}
      {[0, 1, 2, 3].map((i) => (
        <ellipse key={i} cx="100" cy={75 - i * 3.4} rx="7.500" ry="2.800" fill={i % 2 ? BLUE_2 : BLUE} />
      ))}
      <ellipse cx="100" cy="61.500" rx="7.500" ry="2.800" fill={PAPER} />
    </>
  );
}

function Healthcare({ look }) {
  return (
    <>
      <rect x="10" y="10" width="22" height="22" rx="4" fill={BLUE} />
      <path d="M18.500 14.500H23.500V18.500H27.500V23.500H23.500V27.500H18.500V23.500H14.500V18.500H18.500Z" fill={PAPER} />
      <path d="M82 0H120V74C114 70 110 77 104 73C98 69 94 77 88 73C85 71 83 72 82 73Z" fill={BLUE_3} />
      <path d="M92 0V72M103 0V72M113 0V72" stroke={BLUE_2} strokeWidth="1.500" opacity="0.800" />
      <rect x="66" y="0" width="54" height="3.500" fill={INK_2} />
      <rect x="58" y="70" width="58" height="8" rx="3" fill={PAPER} />
      <rect x="94" y="63" width="20" height="8" rx="4" fill={PAPER} />
      <path d="M58 74H116V80H58Z" fill={BLUE} />
      <path d="M66 80V96M108 80V96" stroke={INK_2} strokeWidth="3" />
      <PersonFront x={46} y={54} look={look} coat scale={1.18} />
      <rect x="57" y="72" width="14" height="18" rx="1.500" fill={INK_2} />
      <rect x="59" y="75" width="10" height="13" rx="0.800" fill={PAPER} />
      <path d="M61 79H67M61 82.500H67" stroke={BLUE_2} strokeWidth="1.400" strokeLinecap="round" />
    </>
  );
}

function Operations({ look }) {
  const box = (x, y, w, h, fill) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={w} height={h} rx="1" fill={fill} />
      <rect x={x + w / 2 - 1.5} y={y} width="3" height={h * 0.45} fill={INK} opacity="0.180" />
    </g>
  );
  return (
    <>
      {box(14, 13, 18, 17, BLUE_2)}
      {box(34, 18, 14, 12, PAPER)}
      {box(68, 11, 16, 19, BLUE)}
      {box(87, 16, 20, 14, BLUE_2)}
      {box(12, 45, 20, 15, PAPER)}
      {box(34, 41, 15, 19, BLUE)}
      {box(88, 46, 19, 14, '#ff8d72')}
      {box(16, 74, 24, 18, BLUE)}
      {box(84, 71, 24, 21, PAPER)}
      <g fill={INK_2}>
        <rect x="6" y="6" width="3.600" height="90" />
        <rect x="110.500" y="6" width="3.600" height="90" />
        <rect x="6" y="30" width="108" height="3.600" />
        <rect x="6" y="60" width="108" height="3.600" />
        <rect x="6" y="92" width="108" height="4" />
      </g>
      <PersonFront x={62} y={62} look={look.shirt === PAPER ? { ...look, shirt: BLUE_2 } : look} helmet scale={1.1} />
      <rect x="66" y="75" width="16" height="20" rx="1.500" fill={INK} />
      <rect x="68" y="78" width="12" height="15" rx="0.800" fill={PAPER} />
      <path d="M70.500 82H77.500M70.500 85.500H77.500M70.500 89H75" stroke={BLUE_2} strokeWidth="1.300" strokeLinecap="round" />
    </>
  );
}

function People({ look, second }) {
  return (
    <>
      <rect x="47" y="9" width="26" height="19" rx="1.500" fill={PAPER} />
      <path d="M50 25L57 16L62 22L65 19L70 25Z" fill={BLUE_2} />
      <path d="M8 12H36C39 12 40 14 40 16V26C40 29 38 30 36 30H25L19 36V30H12C9 30 8 28 8 26Z" fill={BLUE} transform="translate(0 -3)" />
      <circle cx="17" cy="18" r="2" fill={PAPER} />
      <circle cx="24" cy="18" r="2" fill={PAPER} />
      <circle cx="31" cy="18" r="2" fill={PAPER} />
      <PersonFront x={28} y={60} look={look} />
      <PersonFront x={92} y={60} look={second} flip />
      <Plant x="110" y="36" scale="0.900" pot={INK} />
      <rect x="100" y="44" width="20" height="3" fill={INK_2} />
      <Desk y={80} />
      <rect x="50" y="71" width="8" height="10" rx="1.200" fill={INK} />
      <rect x="64" y="71" width="8" height="10" rx="1.200" fill={BLUE} />
    </>
  );
}

function Education({ look }) {
  return (
    <>
      <rect x="8" y="8" width="72" height="50" rx="3" fill={PAPER} />
      <rect x="11" y="11" width="66" height="44" rx="1.500" fill={INK} />
      <path d="M18 46L32 20L46 46Z" fill="none" stroke={PAPER} strokeWidth="2" strokeLinejoin="round" />
      <path d="M53 24H71M53 31H66M53 38H70" stroke={BLUE_2} strokeWidth="2.400" strokeLinecap="round" />
      <PersonFront x={95} y={48} look={look} scale={1.12} />
      <path d="M82 66C76 62 72 56 69 49" fill="none" stroke={look.shirt === PAPER ? BLUE_3 : look.shirt} strokeWidth="6" strokeLinecap="round" />
      <path d="M69 49L58 41" stroke={PAPER} strokeWidth="2" strokeLinecap="round" />
      <circle cx="69" cy="49" r="3.400" fill={look.skin} />
      <Desk y={78} />
      <rect x="40" y="73" width="28" height="5.500" rx="1.200" fill={BLUE} />
      <rect x="43" y="68" width="22" height="5.500" rx="1.200" fill="#ff8d72" />
      <rect x="41" y="63" width="25" height="5.500" rx="1.200" fill={BLUE_2} />
      <circle cx="22" cy="65" r="9.500" fill={BLUE} />
      <path d="M15 60C17 57 22 56.500 24 58.500C25 60.500 21 61.500 21.500 64C22 66.500 17.500 67.500 15.500 65.500C14 64 14 62 15 60ZM25 66C27 64.500 30 65.500 30.200 67.500C29.500 70.500 27 72.500 25.500 72C24 71 24 67.500 25 66Z" fill="#ffffff" />
      <path d="M12.500 58.500A12.500 12.500 0 0 0 28 76.500" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M21 76.500V78M15 78.500H27" stroke={INK} strokeWidth="2.400" strokeLinecap="round" />
    </>
  );
}

function Support({ look }) {
  return (
    <>
      <path d="M10 10H40C43 10 44 12 44 14V28C44 31 42 32 40 32H26L19 39V32H14C11 32 10 30 10 28V14C10 11 11 10 14 10Z" fill={PAPER} />
      <path d="M16 18H37M16 24.500H30" stroke={BLUE_2} strokeWidth="2.600" strokeLinecap="round" />
      <path d="M80 18H106C109 18 110 20 110 22V34C110 37 108 38 106 38H102V45L95 38H80C77 38 76 36 76 34V22C76 19 77 18 80 18Z" fill={BLUE} />
      <path d="M82 25.500H104M82 31.500H96" stroke={PAPER} strokeWidth="2.600" strokeLinecap="round" />
      <PersonFront x={60} y={54} look={look} headset scale={1.16} />
      <Desk y={78} />
      <path d="M40 78L44 62H76L80 78Z" fill={INK_2} />
      <circle cx="60" cy="70" r="2.400" fill={BLUE_2} />
      <rect x="36" y="77" width="48" height="3" rx="1.500" fill={INK} />
      <Plant x="102" y="69" scale="0.900" pot={INK} />
    </>
  );
}

export const SCENES = {
  engineering: Engineering,
  design: Design,
  product: Product,
  data: Data,
  marketing: Marketing,
  sales: Sales,
  finance: Finance,
  healthcare: Healthcare,
  operations: Operations,
  people: People,
  education: Education,
  support: Support,
};
