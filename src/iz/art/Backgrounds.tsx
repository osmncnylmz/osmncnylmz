import {random, useCurrentFrame} from 'remotion';
import {Neon} from './Props';

const INK = '#15151C';
const W = 1080;
const H = 1920;

// --- Gece oda: panjurdan sızan pembe neon ışık, yatak, kapı, klima.
export const RoomBg = () => {
  const frame = useCurrentFrame();
  const glow = 0.75 + Math.sin(frame * 0.15) * 0.08 + (frame % 53 === 5 ? -0.3 : 0);
  return (
    <g>
      <defs>
        <linearGradient id="roomWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3B2341" />
          <stop offset="1" stopColor="#24162A" />
        </linearGradient>
        <radialGradient id="roomGlow" cx="0.72" cy="0.32" r="0.55">
          <stop offset="0" stopColor="#FF4FA3" stopOpacity={0.55 * glow} />
          <stop offset="1" stopColor="#FF4FA3" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#roomWall)" />
      {/* duvar kağıdı çizgileri */}
      {Array.from({length: 14}).map((_, i) => (
        <line key={i} x1={i * 80} y1={0} x2={i * 80} y2={1240} stroke="rgba(255,255,255,0.04)" strokeWidth={6} />
      ))}
      {/* kapı */}
      <rect x={70} y={520} width={300} height={720} rx={10} fill="#4A2F33" stroke={INK} strokeWidth={9} />
      <rect x={110} y={570} width={220} height={260} rx={8} fill="none" stroke="#3A2427" strokeWidth={8} />
      <rect x={110} y={880} width={220} height={300} rx={8} fill="none" stroke="#3A2427" strokeWidth={8} />
      <circle cx={330} cy={880} r={14} fill="#D9B45B" stroke={INK} strokeWidth={5} />
      {/* pencere + panjur */}
      <rect x={560} y={360} width={440} height={420} fill="#FF6FB5" opacity={glow} stroke={INK} strokeWidth={9} />
      {Array.from({length: 12}).map((_, i) => (
        <rect key={i} x={560} y={372 + i * 34} width={440} height={18} fill="#5A2346" opacity={0.9} />
      ))}
      <rect x={540} y={350} width={480} height={22} fill="#2A1A2E" stroke={INK} strokeWidth={6} />
      {/* klima */}
      <rect x={640} y={820} width={280} height={120} rx={10} fill="#D8D3CC" stroke={INK} strokeWidth={8} />
      {Array.from({length: 6}).map((_, i) => (
        <line key={i} x1={665} y1={845 + i * 15} x2={895} y2={845 + i * 15} stroke="#9E978F" strokeWidth={5} />
      ))}
      <rect width={W} height={H} fill="url(#roomGlow)" />
      {/* zemin */}
      <rect x={0} y={1240} width={W} height={680} fill="#3A2A22" />
      <ellipse cx={540} cy={1600} rx={520} ry={150} fill="#5B2F3D" opacity={0.7} />
      {/* yatak */}
      <rect x={430} y={1010} width={640} height={120} rx={20} fill="#5A3A2A" stroke={INK} strokeWidth={9} />
      <rect x={410} y={1110} width={680} height={260} rx={30} fill="#C9A15A" stroke={INK} strokeWidth={9} />
      {Array.from({length: 18}).map((_, i) => (
        <circle key={i} cx={450 + (i % 9) * 72} cy={1170 + Math.floor(i / 9) * 90} r={16} fill="#B24A4A" opacity={0.8} />
      ))}
      <rect x={470} y={1060} width={220} height={80} rx={36} fill="#EFE6D6" stroke={INK} strokeWidth={8} />
    </g>
  );
};

// --- Gece sokak: paralaks binalar, sokak lambaları, neon otel tabelası.
export const NightStreetBg = ({scroll = 0}: {readonly scroll?: number}) => {
  const buildings = (layer: number, count: number, baseY: number, color: string, speed: number) =>
    Array.from({length: count}).map((_, i) => {
      const bw = 160 + random(`w${layer}-${i}`) * 140;
      const bh = 500 + random(`h${layer}-${i}`) * 600;
      const bx = (((i * 230 - scroll * speed) % (count * 230)) + count * 230) % (count * 230) - 230;
      return (
        <g key={`${layer}-${i}`}>
          <rect x={bx} y={baseY - bh} width={bw} height={bh} fill={color} stroke={INK} strokeWidth={layer === 1 ? 8 : 0} />
          {Array.from({length: Math.floor(bh / 70)}).map((__, r) =>
            [0, 1, 2].map((c) =>
              random(`l${layer}-${i}-${r}-${c}`) > 0.55 ? (
                <rect key={`${r}-${c}`} x={bx + 22 + c * ((bw - 50) / 3)} y={baseY - bh + 30 + r * 70} width={(bw - 70) / 3} height={36} fill={layer === 1 ? '#FFD27A' : '#E8B860'} opacity={layer === 1 ? 0.95 : 0.5} />
              ) : null,
            ),
          )}
        </g>
      );
    });
  return (
    <g>
      <defs>
        <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0B1030" />
          <stop offset="1" stopColor="#3A1F52" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#nightSky)" />
      <circle cx={850} cy={260} r={70} fill="#F6F0D8" opacity={0.9} />
      {buildings(0, 7, 1250, '#1E1C3A', 0.3)}
      {buildings(1, 6, 1330, '#2A2340', 0.7)}
      <Neon x={830} y={1110} text="OTEL" color="#FF4FA3" size={84} />
      <rect x={0} y={1330} width={W} height={140} fill="#3B3946" stroke={INK} strokeWidth={8} />
      <rect x={0} y={1470} width={W} height={450} fill="#22212B" />
      {Array.from({length: 6}).map((_, i) => {
        const lx = (((i * 260 - scroll * 1.2) % 1560) + 1560) % 1560 - 200;
        return <rect key={i} x={lx} y={1680} width={130} height={18} fill="#E8D36B" opacity={0.8} />;
      })}
      {Array.from({length: 3}).map((_, i) => {
        const px = (((i * 520 - scroll) % 1560) + 1560) % 1560 - 200;
        return (
          <g key={i}>
            <polygon points={`${px},1000 ${px - 140},1460 ${px + 140},1460`} fill="#FFE9A8" opacity={0.12} />
            <rect x={px - 9} y={980} width={18} height={360} fill="#2C2B33" stroke={INK} strokeWidth={6} />
            <rect x={px - 40} y={965} width={80} height={30} rx={12} fill="#FFE9A8" stroke={INK} strokeWidth={6} />
          </g>
        );
      })}
    </g>
  );
};

// --- Gündüz sokak: paralaks binalar, ağaçlar, bulutlar; isteğe bağlı banka binası.
export const DayStreetBg = ({scroll = 0, bankX}: {readonly scroll?: number; readonly bankX?: number}) => {
  const frame = useCurrentFrame();
  const colors = ['#E9C8A0', '#D98E6A', '#C9D6C0', '#E5B5A5', '#BFC8DA'];
  return (
    <g>
      <defs>
        <linearGradient id="daySky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7CC6F2" />
          <stop offset="1" stopColor="#DDF1FB" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#daySky)" />
      {[0, 1, 2].map((i) => {
        const cx = ((i * 450 + frame * 0.6) % 1500) - 200;
        return (
          <g key={i} opacity={0.9}>
            <ellipse cx={cx} cy={260 + i * 90} rx={130} ry={46} fill="#FFFFFF" />
            <ellipse cx={cx + 70} cy={240 + i * 90} rx={90} ry={50} fill="#FFFFFF" />
          </g>
        );
      })}
      {Array.from({length: 7}).map((_, i) => {
        const bw = 260 + random(`dw${i}`) * 80;
        const bh = 700 + random(`dh${i}`) * 400;
        const bx = (((i * 300 - scroll * 0.8) % 2100) + 2100) % 2100 - 300;
        return (
          <g key={i}>
            <rect x={bx} y={1330 - bh} width={bw} height={bh} fill={colors[i % colors.length]} stroke={INK} strokeWidth={8} />
            {Array.from({length: Math.floor(bh / 130)}).map((__, r) =>
              [0, 1].map((c) => (
                <rect key={`${r}-${c}`} x={bx + 40 + c * (bw / 2 - 10)} y={1330 - bh + 50 + r * 130} width={bw / 2 - 70} height={80} fill="#9FD3EA" stroke={INK} strokeWidth={6} />
              )),
            )}
          </g>
        );
      })}
      {bankX === undefined ? null : (
        <g transform={`translate(${bankX} 0)`}>
          <rect x={-330} y={700} width={660} height={630} fill="#EFE7D6" stroke={INK} strokeWidth={9} />
          <polygon points="-370,700 0,520 370,700" fill="#E3D8C2" stroke={INK} strokeWidth={9} />
          <text x={0} y={670} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={70} fill="#5A4A2A">BANKA</text>
          {[-240, -120, 120, 240].map((cx) => (
            <rect key={cx} x={cx - 30} y={740} width={60} height={540} fill="#F7F1E4" stroke={INK} strokeWidth={7} />
          ))}
          <rect x={-70} y={980} width={140} height={300} fill="#3E5A6B" stroke={INK} strokeWidth={8} />
          <rect x={-380} y={1280} width={760} height={50} fill="#D8CDB6" stroke={INK} strokeWidth={8} />
        </g>
      )}
      <rect x={0} y={1330} width={W} height={160} fill="#C9C3B8" stroke={INK} strokeWidth={8} />
      {Array.from({length: 9}).map((_, i) => {
        const tx = (((i * 160 - scroll) % 1440) + 1440) % 1440 - 180;
        return <line key={i} x1={tx} y1={1330} x2={tx - 40} y2={1490} stroke="#ADA697" strokeWidth={6} />;
      })}
      {Array.from({length: 3}).map((_, i) => {
        const tx = (((i * 560 - scroll * 1.1) % 1680) + 1680) % 1680 - 200;
        return (
          <g key={i}>
            <rect x={tx - 14} y={1100} width={28} height={240} fill="#6B4A32" stroke={INK} strokeWidth={6} />
            <circle cx={tx} cy={1060} r={110} fill="#5FA35A" stroke={INK} strokeWidth={8} />
            <circle cx={tx - 50} cy={1020} r={60} fill="#6FB866" />
          </g>
        );
      })}
      <rect x={0} y={1490} width={W} height={430} fill="#4A4A52" />
    </g>
  );
};

// --- Banka gişesi iç mekân: tezgâh, cam bölme ve konuşma deliği.
export const BankInteriorBg = () => (
  <g>
    <rect width={W} height={H} fill="#E9E1CF" />
    {Array.from({length: 8}).map((_, i) => (
      <rect key={i} x={i * 140} y={0} width={70} height={1100} fill="rgba(0,0,0,0.035)" />
    ))}
  </g>
);

export const BankCounter = () => (
  <g>
    {/* cam bölme */}
    <rect x={110} y={420} width={860} height={680} fill="rgba(190,225,240,0.28)" stroke={INK} strokeWidth={9} />
    <line x1={200} y1={470} x2={330} y2={600} stroke="rgba(255,255,255,0.7)" strokeWidth={14} strokeLinecap="round" />
    <circle cx={540} cy={840} r={70} fill="none" stroke={INK} strokeWidth={7} />
    {Array.from({length: 5}).map((_, i) => (
      <circle key={i} cx={510 + (i % 3) * 30} cy={815 + Math.floor(i / 3) * 40} r={6} fill={INK} />
    ))}
    {/* tezgâh */}
    <rect x={0} y={1090} width={W} height={120} fill="#8A5A3A" stroke={INK} strokeWidth={9} />
    <rect x={0} y={1210} width={W} height={710} fill="#6E4630" />
  </g>
);

// --- Analist ofisi: koyu oda, masa lambası ışığı.
export const OfficeBg = () => (
  <g>
    <defs>
      <radialGradient id="lamp" cx="0.5" cy="0.45" r="0.6">
        <stop offset="0" stopColor="#3B4A6B" stopOpacity={0.9} />
        <stop offset="1" stopColor="#0E1222" stopOpacity={1} />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill="url(#lamp)" />
    {Array.from({length: 4}).map((_, i) => (
      <rect key={i} x={80 + i * 240} y={260} width={180} height={240} rx={10} fill="#1A2036" stroke={INK} strokeWidth={6} />
    ))}
    <rect x={0} y={1380} width={W} height={540} fill="#3A2A22" stroke={INK} strokeWidth={9} />
  </g>
);
