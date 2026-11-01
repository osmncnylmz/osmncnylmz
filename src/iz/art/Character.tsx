import {useCurrentFrame} from 'remotion';

// Kodla çizilmiş çizgi film karakteri. Orijin = iki ayağın ortası; yukarı negatif y.
// Boy ~830 birim (scale 1). Tüm hareketler kareye bağlı, CSS animasyonu yok.
export type Mood = 'neutral' | 'worried' | 'strain' | 'shock' | 'smirk' | 'angry';
export type Arms = 'down' | 'lift' | 'signs' | 'cup' | 'wave';

type Props = {
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
  readonly mood?: Mood;
  readonly walk?: boolean;
  readonly arms?: Arms;
  readonly sweat?: boolean;
  readonly backpack?: boolean;
  readonly sit?: boolean;
  readonly back?: boolean; // arkadan görünüm (yüz yok)
  readonly hat?: 'beanie' | 'none';
  readonly hair?: string;
  readonly glasses?: boolean;
  readonly mustache?: boolean;
  readonly top?: string; // kapüşonlu / gömlek rengi
  readonly beanie?: string;
  readonly tie?: boolean;
  readonly skin?: string;
};

const INK = '#15151C';
const SW = 9; // kontur kalınlığı

export const Character = ({
  x,
  y,
  scale = 1,
  mood = 'neutral',
  walk = false,
  arms = 'down',
  sweat = false,
  backpack = false,
  sit = false,
  back = false,
  hat = 'beanie',
  hair = '#2A2522',
  glasses = false,
  mustache = false,
  top = '#3B4A6B',
  beanie = '#E8A33D',
  tie = false,
  skin = '#F4EFE6',
}: Props) => {
  const frame = useCurrentFrame();
  const phase = frame * 0.32;
  const swing = walk ? Math.sin(phase) : 0;
  const bob = walk ? -Math.abs(Math.cos(phase)) * 10 : Math.sin(frame * 0.08) * 3; // nefes
  const blink = frame % 84 < 4 ? 0.12 : 1;
  const shake = mood === 'strain' ? Math.sin(frame * 2.2) * 3 : 0;

  const legLen = sit ? 150 : 255;
  const legAngle = 24 * swing;

  // Kol açıları (derece, 0 = aşağı). Sol kol pozitif = dışa.
  let lArm = 12 + (walk ? -28 * swing : 0);
  let rArm = -12 + (walk ? 28 * swing : 0);
  if (arms === 'lift') {
    lArm = 18;
    rArm = -18;
  } else if (arms === 'signs') {
    lArm = 160 + Math.sin(frame * 0.2) * 6;
    rArm = -160 - Math.sin(frame * 0.2 + 1) * 6;
  } else if (arms === 'cup') {
    lArm = 12;
    rArm = -55;
  } else if (arms === 'wave') {
    rArm = -150 + Math.sin(frame * 0.5) * 18;
  }

  const Leg = ({side}: {readonly side: 1 | -1}) => (
    <g transform={`translate(${side * 40} -255) rotate(${side === 1 ? legAngle : -legAngle})`}>
      <rect x={-21} y={0} width={42} height={legLen} rx={21} fill="#20263A" stroke={INK} strokeWidth={SW} />
      <path
        d={`M ${-34} ${legLen - 6} q 0 -30 34 -30 q 50 0 58 34 z`}
        transform={side === -1 ? 'scale(-1 1)' : undefined}
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth={SW}
        strokeLinejoin="round"
      />
    </g>
  );

  const Arm = ({side, angle}: {readonly side: 1 | -1; readonly angle: number}) => (
    <g transform={`translate(${side * 92} -500) rotate(${angle})`}>
      <rect x={-22} y={-10} width={44} height={225} rx={22} fill={top} stroke={INK} strokeWidth={SW} />
      <circle cx={0} cy={226} r={26} fill={skin} stroke={INK} strokeWidth={SW} />
    </g>
  );

  const browY = -700;
  const brow = (side: 1 | -1) => {
    const inner = {neutral: 0, worried: -14, strain: 12, shock: -18, smirk: side === 1 ? -10 : 4, angry: 16}[mood];
    return (
      <line
        x1={side * 22}
        y1={browY + inner}
        x2={side * 66}
        y2={browY - inner * 0.3}
        stroke={INK}
        strokeWidth={10}
        strokeLinecap="round"
      />
    );
  };

  const mouth = () => {
    switch (mood) {
      case 'worried':
        return <path d="M -30 -592 q 15 -14 30 0 q 15 14 30 0" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />;
      case 'strain':
        return <rect x={-34} y={-604} width={68} height={24} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={7} />;
      case 'shock':
        return <ellipse cx={0} cy={-590} rx={20} ry={26} fill={INK} />;
      case 'smirk':
        return <path d="M -26 -596 q 30 14 54 -12" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />;
      case 'angry':
        return <path d="M -30 -584 q 30 -22 60 0" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />;
      default:
        return <line x1={-22} y1={-592} x2={22} y2={-592} stroke={INK} strokeWidth={8} strokeLinecap="round" />;
    }
  };

  const eyes = () =>
    mood === 'shock' ? (
      <>
        {[-40, 40].map((ex) => (
          <g key={ex}>
            <circle cx={ex} cy={-650} r={24} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
            <circle cx={ex} cy={-648} r={9} fill={INK} />
          </g>
        ))}
      </>
    ) : (
      <>
        <ellipse cx={-40} cy={-650} rx={12} ry={17 * blink} fill={INK} />
        <ellipse cx={40} cy={-650} rx={12} ry={17 * blink} fill={INK} />
      </>
    );

  const drop = (frame * 3) % 90;

  return (
    <g transform={`translate(${x + shake} ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={6} rx={130} ry={22} fill="rgba(0,0,0,0.28)" />
      <g transform={`translate(0 ${bob})`}>
        <Leg side={-1} />
        <Leg side={1} />
        {backpack && !back ? (
          <rect x={-150} y={-520} width={300} height={250} rx={60} fill="#2C2C30" stroke={INK} strokeWidth={SW} />
        ) : null}
        {/* Gövde */}
        <path
          d="M -100 -250 L -110 -480 Q -110 -545 -40 -548 L 40 -548 Q 110 -545 110 -480 L 100 -250 Z"
          fill={top}
          stroke={INK}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
        {!back && !tie ? <rect x={-62} y={-360} width={124} height={70} rx={24} fill="rgba(255,255,255,0.12)" stroke={INK} strokeWidth={6} /> : null}
        {tie ? <path d="M 0 -540 l -18 30 l 18 150 l 18 -150 z" fill="#B23A48" stroke={INK} strokeWidth={6} /> : null}
        {backpack && back ? (
          <g>
            <rect x={-120} y={-540} width={240} height={290} rx={56} fill="#2C2C30" stroke={INK} strokeWidth={SW} />
            <rect x={-80} y={-420} width={160} height={110} rx={28} fill="#3A3A40" stroke={INK} strokeWidth={6} />
            {/* fermuardan taşan para */}
            {[-60, -20, 25, 60].map((bx, i) => (
              <rect key={bx} x={bx - 18} y={-560 - (i % 2) * 14} width={46} height={26} rx={4} fill="#6BBF7F" stroke={INK} strokeWidth={5} transform={`rotate(${(i - 1.5) * 12} ${bx} -550)`} />
            ))}
          </g>
        ) : null}
        <Arm side={-1} angle={lArm} />
        <Arm side={1} angle={rArm} />
        {arms === 'cup' ? (
          <g transform="translate(120 -330)">
            <rect x={-26} y={-36} width={52} height={60} rx={8} fill="#E9D8B4" stroke={INK} strokeWidth={6} />
            <path d={`M -10 -44 q 8 -${16 + Math.sin(frame * 0.2) * 6} 0 -34`} fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth={5} />
          </g>
        ) : null}
        {/* Kafa */}
        <circle cx={0} cy={-655} r={118} fill={skin} stroke={INK} strokeWidth={SW} />
        {hat === 'beanie' ? (
          <g>
            <path d="M -121 -672 Q -124 -800 0 -805 Q 124 -800 121 -672 Z" fill={beanie} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
            <rect x={-128} y={-708} width={256} height={42} rx={18} fill={beanie} stroke={INK} strokeWidth={SW} />
            <circle cx={0} cy={-812} r={24} fill={beanie} stroke={INK} strokeWidth={SW} />
          </g>
        ) : (
          <path d="M -118 -660 Q -125 -790 0 -790 Q 125 -790 118 -660 Q 90 -730 0 -728 Q -90 -730 -118 -660 Z" fill={hair} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        )}
        {back ? null : (
          <g>
            {eyes()}
            {brow(-1)}
            {brow(1)}
            {mouth()}
            {glasses ? (
              <g fill="none" stroke={INK} strokeWidth={7}>
                <rect x={-78} y={-680} width={66} height={54} rx={14} />
                <rect x={12} y={-680} width={66} height={54} rx={14} />
                <line x1={-12} y1={-656} x2={12} y2={-656} />
              </g>
            ) : null}
            {mustache ? <path d="M -46 -612 q 23 -22 46 -4 q 23 -18 46 4 q -23 14 -46 0 q -23 14 -46 0 z" fill={hair} stroke={INK} strokeWidth={5} /> : null}
            {sweat ? (
              <path
                d={`M 112 ${-720 + drop} q 14 22 0 34 q -14 -12 0 -34 z`}
                fill="#8FD8FF"
                stroke={INK}
                strokeWidth={5}
                opacity={drop < 70 ? 1 : 0}
              />
            ) : null}
          </g>
        )}
      </g>
    </g>
  );
};
