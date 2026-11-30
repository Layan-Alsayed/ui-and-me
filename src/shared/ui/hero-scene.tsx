type HeroSceneProps = {
  label: string;
  className?: string;
};

const INK = 'var(--text)';
const KLEIN = '#1f3fff';
const YELLOW = '#ffd23f';
const PINK = '#ff4f8b';
const GOLD = '#d9a400';
const VELVET = '#b3122e';

/** Pupils look up and slightly to the side, toward the wall. */
function Eyes({ x, y, gap = 24, r = 8 }: { x: number; y: number; gap?: number; r?: number }) {
  return (
    <g stroke={INK} strokeWidth={2}>
      {[x - gap / 2, x + gap / 2].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={y} r={r} fill="#ffffff" />
          <circle cx={cx + 1} cy={y - 3} r={r / 2.4} fill="#111111" stroke="none" />
        </g>
      ))}
    </g>
  );
}

function Lamp({ x }: { x: number }) {
  return (
    <g>
      <polygon
        points={`${x - 14},34 ${x + 14},34 ${x + 62},150 ${x - 62},150`}
        fill={YELLOW}
        opacity={0.18}
      />
      <line x1={x} y1={0} x2={x} y2={22} stroke={INK} strokeWidth={2} />
      <path d={`M${x - 14} 34 L${x - 7} 20 H${x + 7} L${x + 14} 34 Z`} fill={INK} />
    </g>
  );
}

function Plaque({ x, width = 56 }: { x: number; width?: number }) {
  return (
    <g>
      <rect
        x={x - width / 2}
        y={190}
        width={width}
        height={12}
        rx={2}
        fill="var(--surface)"
        stroke={INK}
        strokeWidth={1.5}
      />
      <rect
        x={x - width / 2 + 8}
        y={195}
        width={width - 16}
        height={2.5}
        rx={1}
        fill="var(--muted)"
      />
    </g>
  );
}

function Post({ x }: { x: number }) {
  return (
    <g stroke={INK} strokeWidth={2}>
      <rect x={x - 4} y={262} width={8} height={62} fill={GOLD} />
      <ellipse cx={x} cy={326} rx={14} ry={4} fill={GOLD} />
      <circle cx={x} cy={258} r={7} fill={GOLD} />
    </g>
  );
}

/** A gallery wall with three framed UIs, lamps, a velvet rope and three visitors. */
export function HeroScene({ label, className = '' }: HeroSceneProps) {
  return (
    <svg
      viewBox="0 0 560 400"
      role="img"
      aria-label={label}
      className={`block h-auto w-full ${className}`}
      style={{ direction: 'ltr' }}
    >
      {/* Wall and floor */}
      <rect width={560} height={400} fill="var(--bg)" />
      <rect y={232} width={560} height={168} fill="var(--surface)" />
      <line x1={0} y1={232} x2={560} y2={232} stroke={INK} strokeWidth={2} />

      <Lamp x={110} />
      <Lamp x={280} />
      <Lamp x={450} />

      {/* Frame 1: web page */}
      <rect
        x={40}
        y={62}
        width={140}
        height={104}
        rx={4}
        fill={KLEIN}
        stroke={INK}
        strokeWidth={2}
      />
      <rect x={50} y={72} width={120} height={84} fill="#ffffff" />
      <rect x={50} y={72} width={120} height={10} fill="#ece8de" />
      <circle cx={57} cy={77} r={2} fill={PINK} />
      <rect x={130} y={75} width={32} height={4} rx={2} fill="#5c5a55" />
      <rect x={58} y={92} width={60} height={7} rx={2} fill="#111111" />
      <rect x={58} y={104} width={46} height={4} rx={2} fill="#5c5a55" />
      <rect x={58} y={116} width={30} height={10} rx={3} fill={KLEIN} />
      <rect x={124} y={90} width={38} height={38} rx={4} fill={YELLOW} />
      <rect x={58} y={136} width={104} height={12} rx={2} fill="#ece8de" />
      <Plaque x={110} />

      {/* Frame 2: mobile app */}
      <rect
        x={246}
        y={48}
        width={68}
        height={128}
        rx={6}
        fill={KLEIN}
        stroke={INK}
        strokeWidth={2}
      />
      <rect x={254} y={56} width={52} height={112} rx={4} fill="#ffffff" />
      <rect x={260} y={63} width={28} height={5} rx={2} fill="#111111" />
      <rect x={260} y={75} width={40} height={30} rx={4} fill={PINK} />
      <rect x={260} y={111} width={40} height={14} rx={3} fill="#ece8de" />
      <rect x={260} y={129} width={40} height={14} rx={3} fill="#ece8de" />
      <rect x={260} y={150} width={40} height={10} rx={5} fill={KLEIN} />
      <Plaque x={280} width={48} />

      {/* Frame 3: dark web page */}
      <rect
        x={380}
        y={62}
        width={140}
        height={104}
        rx={4}
        fill={KLEIN}
        stroke={INK}
        strokeWidth={2}
      />
      <rect x={390} y={72} width={120} height={84} fill="#121018" />
      <rect x={398} y={80} width={22} height={4} rx={2} fill="#f4f1ea" />
      <rect x={470} y={80} width={32} height={4} rx={2} fill="#a9a5b3" />
      <rect x={398} y={96} width={28} height={28} rx={14} fill={YELLOW} />
      <rect x={434} y={98} width={68} height={6} rx={2} fill="#f4f1ea" />
      <rect x={434} y={110} width={50} height={4} rx={2} fill="#a9a5b3" />
      <rect x={398} y={134} width={32} height={14} rx={3} fill="#1d1b24" />
      <rect x={434} y={134} width={32} height={14} rx={3} fill="#1d1b24" />
      <rect x={470} y={134} width={32} height={14} rx={3} fill="#8c9bff" />
      <Plaque x={450} />

      {/* Velvet rope */}
      <path
        d="M30 262 Q117 300 205 262 Q290 300 375 262 Q452 300 530 262"
        fill="none"
        stroke={VELVET}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <Post x={30} />
      <Post x={205} />
      <Post x={375} />
      <Post x={530} />

      {/* Pink circle with yellow headphones */}
      <circle cx={120} cy={348} r={40} fill={PINK} stroke={INK} strokeWidth={3} />
      <path d="M76 346 A45 45 0 0 1 164 346" fill="none" stroke={YELLOW} strokeWidth={7} />
      <path
        d="M76 346 A45 45 0 0 1 164 346"
        fill="none"
        stroke={INK}
        strokeWidth={1.5}
        opacity={0.6}
      />
      <rect
        x={68}
        y={332}
        width={14}
        height={30}
        rx={6}
        fill={YELLOW}
        stroke={INK}
        strokeWidth={2}
      />
      <rect
        x={158}
        y={332}
        width={14}
        height={30}
        rx={6}
        fill={YELLOW}
        stroke={INK}
        strokeWidth={2}
      />
      <Eyes x={120} y={340} />

      {/* Yellow trapezoid with a blue beret */}
      <polygon
        points="252,392 328,392 312,306 268,306"
        fill={YELLOW}
        stroke={INK}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <g transform="rotate(-10 290 304)">
        <ellipse cx={290} cy={302} rx={30} ry={9} fill={KLEIN} stroke={INK} strokeWidth={2} />
        <circle cx={290} cy={291} r={3.5} fill={KLEIN} stroke={INK} strokeWidth={1.5} />
      </g>
      <Eyes x={290} y={336} gap={22} />

      {/* Pink triangle with a golden monocle */}
      <polygon
        points="408,394 492,394 450,300"
        fill={PINK}
        stroke={INK}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <Eyes x={450} y={360} gap={20} r={7} />
      <circle cx={460} cy={360} r={11} fill="none" stroke={GOLD} strokeWidth={3} />
      <path d="M470 365 Q478 378 472 392" fill="none" stroke={GOLD} strokeWidth={1.5} />
    </svg>
  );
}
