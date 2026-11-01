import {useCurrentFrame} from 'remotion';

const INK = '#15151C';

// Stilize banknot. Gerçek bir banknotun kopyası değildir: sadece renk, "200" ve ₺ işareti.
export const Banknote = ({x, y, w = 300, rotate = 0}: {readonly x: number; readonly y: number; readonly w?: number; readonly rotate?: number}) => {
  const h = w / 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.04} fill="#7FC79A" stroke={INK} strokeWidth={w * 0.025} />
      <rect x={-w / 2 + w * 0.05} y={-h / 2 + h * 0.1} width={w * 0.9} height={h * 0.8} rx={w * 0.03} fill="none" stroke="#3E7D57" strokeWidth={w * 0.012} />
      <circle cx={-w * 0.18} cy={0} r={h * 0.28} fill="#A8DDB9" stroke="#3E7D57" strokeWidth={w * 0.012} />
      <text x={-w * 0.18} y={h * 0.11} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={h * 0.3} fill="#2F6B45">₺</text>
      <text x={w * 0.4} y={-h * 0.12} textAnchor="end" fontFamily="Inter" fontWeight={900} fontSize={h * 0.34} fill="#2F6B45">200</text>
      <rect x={w * 0.08} y={h * 0.08} width={w * 0.32} height={h * 0.08} rx={h * 0.04} fill="#3E7D57" opacity={0.5} />
      <rect x={w * 0.08} y={h * 0.22} width={w * 0.22} height={h * 0.08} rx={h * 0.04} fill="#3E7D57" opacity={0.5} />
    </g>
  );
};

// Açık fermuarlı spor çanta, içinden para destesi taşıyor.
export const DuffelBag = ({x, y, w = 420, tag, open = true}: {readonly x: number; readonly y: number; readonly w?: number; readonly tag?: string; readonly open?: boolean}) => {
  const h = w * 0.5;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={h * 0.5} rx={w * 0.52} ry={h * 0.12} fill="rgba(0,0,0,0.3)" />
      <path d={`M ${-w * 0.25} ${-h * 0.45} q ${w * 0.25} ${-h * 0.6} ${w * 0.5} 0`} fill="none" stroke={INK} strokeWidth={w * 0.05} strokeLinecap="round" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.45} fill="#2B2D34" stroke={INK} strokeWidth={w * 0.022} />
      <rect x={-w * 0.48} y={-h * 0.1} width={w * 0.96} height={h * 0.12} fill="#3A3D46" />
      {open ? (
        <g>
          <ellipse cx={0} cy={-h * 0.42} rx={w * 0.36} ry={h * 0.14} fill="#1A1B20" stroke={INK} strokeWidth={w * 0.015} />
          {[-0.26, -0.13, 0, 0.13, 0.26].map((p, i) => (
            <rect
              key={p}
              x={w * p - w * 0.07}
              y={-h * 0.62 - (i % 2) * h * 0.06}
              width={w * 0.14}
              height={h * 0.26}
              rx={w * 0.01}
              fill="#7FC79A"
              stroke={INK}
              strokeWidth={w * 0.012}
              transform={`rotate(${(i - 2) * 9} ${w * p} ${-h * 0.5})`}
            />
          ))}
        </g>
      ) : null}
      {tag ? (
        <g transform={`translate(${w * 0.36} ${-h * 0.05}) rotate(10)`}>
          <line x1={0} y1={-h * 0.2} x2={0} y2={0} stroke={INK} strokeWidth={6} />
          <rect x={-w * 0.13} y={0} width={w * 0.26} height={h * 0.32} rx={12} fill="#FFE07A" stroke={INK} strokeWidth={6} />
          <text x={0} y={h * 0.22} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={h * 0.15} fill={INK}>{tag}</text>
        </g>
      ) : null}
    </g>
  );
};

// Neon tabela: hafif titreme (flicker) ile.
export const Neon = ({x, y, text, color, size = 90}: {readonly x: number; readonly y: number; readonly text: string; readonly color: string; readonly size?: number}) => {
  const frame = useCurrentFrame();
  const on = frame % 47 === 3 || frame % 61 === 7 ? 0.35 : 1;
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fontFamily="Inter"
      fontWeight={900}
      fontSize={size}
      fill={color}
      opacity={on}
      style={{filter: `drop-shadow(0 0 18px ${color}) drop-shadow(0 0 40px ${color})`}}
    >
      {text}
    </text>
  );
};

// Basit çizgi film araba (yan görünüm). Orijin = iki tekerleğin ortası, zemin seviyesi.
export const Car = ({x, y, w = 620, color = '#E5484D'}: {readonly x: number; readonly y: number; readonly w?: number; readonly color?: string}) => {
  const frame = useCurrentFrame();
  const shine = ((frame * 6) % (w * 2)) - w;
  const s = w / 620;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={330} ry={22} fill="rgba(0,0,0,0.3)" />
      <path d="M -300 -60 Q -300 -120 -230 -130 L -150 -140 Q -90 -230 20 -232 Q 140 -232 200 -150 L 270 -140 Q 310 -130 310 -80 L 310 -50 Q 310 -30 290 -30 L -285 -30 Q -300 -30 -300 -60 Z" fill={color} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d="M -130 -145 Q -80 -212 10 -214 L 10 -145 Z" fill="#BFE6F5" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M 30 -145 L 30 -214 Q 120 -212 175 -145 Z" fill="#BFE6F5" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <clipPath id="carGlass">
        <path d="M -130 -145 Q -80 -212 10 -214 L 10 -145 Z M 30 -145 L 30 -214 Q 120 -212 175 -145 Z" />
      </clipPath>
      <rect x={shine} y={-230} width={40} height={100} fill="rgba(255,255,255,0.7)" transform="skewX(-20)" clipPath="url(#carGlass)" />
      <rect x={250} y={-110} width={50} height={24} rx={8} fill="#FFE07A" stroke={INK} strokeWidth={6} />
      <rect x={-300} y={-100} width={30} height={22} rx={6} fill="#FF8A8A" stroke={INK} strokeWidth={6} />
      {[-180, 180].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={-30} r={62} fill="#22232A" stroke={INK} strokeWidth={10} />
          <circle cx={cx} cy={-30} r={28} fill="#B9BCC6" stroke={INK} strokeWidth={6} />
        </g>
      ))}
    </g>
  );
};

// Galeri vitrini: cam, içinde araba, "SATILIK" etiketi.
export const Showroom = ({x, y}: {readonly x: number; readonly y: number}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-470} y={-820} width={940} height={820} fill="#EDEFF3" stroke={INK} strokeWidth={10} />
    <rect x={-470} y={-900} width={940} height={90} fill="#2C2F3A" stroke={INK} strokeWidth={10} />
    <text x={0} y={-838} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={56} fill="#F5F7FF">OTO GALERİ</text>
    <rect x={-430} y={-780} width={860} height={740} fill="#DCEFF8" stroke={INK} strokeWidth={8} />
    <rect x={-430} y={-120} width={860} height={80} fill="#C9CED8" />
    <Car x={0} y={-90} w={700} />
    <g transform="translate(210 -520) rotate(8)">
      <line x1={0} y1={-60} x2={0} y2={0} stroke={INK} strokeWidth={6} />
      <rect x={-120} y={0} width={240} height={110} rx={14} fill="#FFE07A" stroke={INK} strokeWidth={8} />
      <text x={0} y={72} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={54} fill={INK}>SATILIK</text>
    </g>
    <line x1={-380} y1={-740} x2={-280} y2={-620} stroke="rgba(255,255,255,0.8)" strokeWidth={18} strokeLinecap="round" />
    <line x1={-330} y1={-760} x2={-250} y2={-660} stroke="rgba(255,255,255,0.6)" strokeWidth={8} strokeLinecap="round" />
  </g>
);
