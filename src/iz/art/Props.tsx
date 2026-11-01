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
