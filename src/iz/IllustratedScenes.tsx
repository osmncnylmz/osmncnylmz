import {interpolate, Interactive, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {Headline} from '../reel/Headline';
import {colors, fonts} from '../theme';
import {clamp, out, pop} from './anim';
import {BankCounter, BankInteriorBg, DayStreetBg, NightStreetBg, OfficeBg, RoomBg} from './art/Backgrounds';
import {Character} from './art/Character';
import {Banknote, DuffelBag, Showroom} from './art/Props';
import {Caption} from './Caption';
import {Shade, Stage} from './Stage';

const labelStyle = {
  position: 'absolute',
  top: 260,
  left: 0,
  right: 0,
  textAlign: 'center',
  fontFamily: fonts.mono,
  fontWeight: 700,
  fontSize: 40,
  letterSpacing: '0.16em',
  color: colors.white,
  WebkitTextStroke: '10px #15151C',
  paintOrder: 'stroke fill',
} as const;

// ---------------------------------------------------------------- 1 · Kanca: oda, yatakta para çantaları
const HookArt = () => {
  const frame = useCurrentFrame();
  return (
    <Stage zoom={interpolate(frame, [0, 85], [1, 1.08], clamp)}>
      <RoomBg />
      <DuffelBag x={640} y={1080} w={380} />
      <DuffelBag x={930} y={1100} w={330} />
      <Character x={300} y={1600} scale={0.95} mood={frame < 34 ? 'shock' : 'worried'} sweat={frame >= 34} />
    </Stage>
  );
};

const Punch = ({children}: {readonly children: string}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const start = 1.45 * fps; // seslendirmede "Ama harcayamazsın" anı
  return (
    <div
      style={{
        alignSelf: 'center',
        fontFamily: fonts.display,
        fontWeight: 900,
        fontSize: 100,
        lineHeight: 1.05,
        color: colors.ink,
        background: colors.red,
        padding: '14px 34px 22px',
        borderRadius: 26,
        textAlign: 'center',
        opacity: interpolate(frame, [start, start + 3], [0, 1], clamp),
        scale: interpolate(frame, [start, start + 10], [1.8, 1], pop),
        rotate: interpolate(frame, [start, start + 10], ['8deg', '-3deg'], out),
      }}
    >
      {children}
    </div>
  );
};

const HookSceneInner = ({line1, line2}: {readonly line1: string; readonly line2: string}) => (
  <>
    <HookArt />
    <Shade bottom={false} />
    <div style={{position: 'absolute', top: 280, left: 80, right: 80, display: 'flex', flexDirection: 'column', gap: 40}}>
      <Headline
        name="Kanca 1"
        style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 104, color: colors.white, textAlign: 'center', WebkitTextStroke: '14px #15151C', paintOrder: 'stroke fill'}}
      >
        {line1}
      </Headline>
      <Punch>{line2}</Punch>
    </div>
  </>
);

export const IlluHook = Interactive.create({
  Component: HookSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    line1: {type: 'string', default: '', description: 'Kanca 1. satır'},
    line2: {type: 'string', default: '', description: 'Kanca 2. satır'},
  },
});

// ---------------------------------------------------------------- 2 · Başlık: gece sokak
const TitleArt = () => {
  const frame = useCurrentFrame();
  return (
    <Stage>
      <NightStreetBg scroll={frame * 5} />
      <Character x={540} y={1560} scale={0.55} walk backpack mood="worried" />
    </Stage>
  );
};

const BigTitle = ({children}: {readonly children: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        fontFamily: fonts.display,
        fontWeight: 900,
        fontSize: 180,
        lineHeight: 0.95,
        letterSpacing: '-0.05em',
        color: colors.red,
        textAlign: 'center',
        textShadow: `0 0 60px ${colors.red}`,
        opacity: interpolate(frame, [40, 44], [0, 1], clamp),
        scale: interpolate(frame, [40, 52], [1.6, 1], out),
      }}
    >
      {children}
    </div>
  );
};

// Kırmızı-mavi polis ışığı: ekran kenarlarında dönüşümlü yanıp söner.
const PoliceLights = () => {
  const frame = useCurrentFrame();
  const red = Math.floor(frame / 6) % 2 === 0;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: red
          ? 'radial-gradient(circle at 0% 70%, rgba(255,40,60,0.55), transparent 55%)'
          : 'radial-gradient(circle at 100% 70%, rgba(40,110,255,0.55), transparent 55%)',
      }}
    />
  );
};

const TitleSceneInner = ({label, small, big}: {readonly label: string; readonly small: string; readonly big: string}) => (
  <>
    <TitleArt />
    <PoliceLights />
    <Shade bottom={false} />
    <div style={labelStyle}>{label}</div>
    <div style={{position: 'absolute', top: 340, left: 60, right: 60, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
      <Headline name="Küçük başlık" delay={0.4} style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 120, color: colors.white, textAlign: 'center'}}>
        {small}
      </Headline>
      <BigTitle>{big}</BigTitle>
    </div>
  </>
);

export const IlluTitle = Interactive.create({
  Component: TitleSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    label: {type: 'string', default: '', description: 'Etiket'},
    small: {type: 'string', default: '', description: 'Üst satır'},
    big: {type: 'string', default: '', description: 'Dev satır'},
  },
});

// ---------------------------------------------------------------- 3 · Banknot yağmuru
const MoneyRain = () => {
  const frame = useCurrentFrame();
  const notes = Array.from({length: 26}).map((_, i) => {
    const sx = random(`nx${i}`) * 1180 - 50;
    const delay = random(`nd${i}`) * 40 + 30;
    const speed = 14 + random(`ns${i}`) * 10;
    const y = -200 + Math.max(0, frame - delay) * speed;
    const rot = (random(`nr${i}`) - 0.5) * 80 + Math.sin((frame + i * 10) * 0.12) * 20;
    return {sx: sx + Math.sin((frame + i * 7) * 0.08) * 40, y, rot, w: 150 + random(`nw${i}`) * 90};
  });
  const big = interpolate(frame, [0, 14], [0.2, 1], pop);
  return (
    <Stage>
      <rect width={1080} height={1920} fill="#10251B" />
      {Array.from({length: 10}).map((_, i) => (
        <circle key={i} cx={random(`gx${i}`) * 1080} cy={random(`gy${i}`) * 1920} r={160} fill="#1E4A33" opacity={0.5} />
      ))}
      {notes.map((n, i) => (
        <Banknote key={i} x={n.sx} y={n.y} w={n.w} rotate={n.rot} />
      ))}
      <g transform={`translate(540 900) scale(${big}) rotate(${Math.sin(frame * 0.1) * 4})`}>
        <Banknote x={0} y={0} w={640} />
      </g>
    </Stage>
  );
};

const BillsSceneInner = ({label, first, second}: {readonly label: string; readonly first: string; readonly second: string}) => (
  <>
    <MoneyRain />
    <div style={labelStyle}>{label}</div>
    <Caption text={first} from={0.05} to={0.9} top={1290} size={68} />
    <Caption text={second} from={1.0} to={2.2} top={1490} size={68} />
  </>
);

export const IlluBills = Interactive.create({
  Component: BillsSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    label: {type: 'string', default: '', description: 'Etiket'},
    first: {type: 'string', default: '', description: '1. altyazı'},
    second: {type: 'string', default: '', description: '2. altyazı'},
  },
});

// ---------------------------------------------------------------- 4 · Çantayı kaldırmaya çalışmak
const LiftArt = ({tag}: {readonly tag: string}) => {
  const frame = useCurrentFrame();
  const lift = Math.max(0, Math.sin(frame * 0.35)) * 14;
  return (
    <Stage zoom={1.12} cy={1200}>
      <RoomBg />
      <Character x={540} y={1650} scale={0.95} arms="lift" mood="strain" sweat />
      <DuffelBag x={540 + Math.sin(frame * 2) * 4} y={1420 - lift} w={460} tag={tag} />
    </Stage>
  );
};

const LiftSceneInner = ({tag, caption}: {readonly tag: string; readonly caption: string}) => (
  <>
    <LiftArt tag={tag} />
    <Shade top={false} />
    <Caption text={caption} from={0.05} to={2.2} top={1600} size={70} />
  </>
);

export const IlluLift = Interactive.create({
  Component: LiftSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    tag: {type: 'string', default: '', description: 'Çanta etiketi'},
    caption: {type: 'string', default: '', description: 'Altyazı'},
  },
});

// ---------------------------------------------------------------- 5 · Galeri: harcamaya çalışmak
const ShowroomArt = () => {
  const frame = useCurrentFrame();
  return (
    <Stage zoom={interpolate(frame, [0, 100], [1, 1.06], clamp)}>
      <DayStreetBg scroll={0} />
      <Showroom x={540} y={1330} />
      <Character x={250} y={1660} scale={0.8} mood={frame < 40 ? 'smirk' : 'worried'} backpack />
    </Stage>
  );
};

const ShowroomSceneInner = ({label, caption}: {readonly label: string; readonly caption: string}) => (
  <>
    <ShowroomArt />
    <Shade bottom={false} />
    <div style={labelStyle}>{label}</div>
    <Caption text={caption} from={0.05} to={2.6} top={1600} size={70} />
  </>
);

export const IlluShowroom = Interactive.create({
  Component: ShowroomSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    label: {type: 'string', default: '', description: 'Etiket'},
    caption: {type: 'string', default: '', description: 'Altyazı'},
  },
});

// ---------------------------------------------------------------- 6 · Banka gişesi
const TellerArt = () => (
  <Stage>
    <BankInteriorBg />
    <Character x={540} y={1560} scale={0.9} hat="none" hair="#3A2A24" glasses top="#F2F2F2" tie mood="angry" />
    <BankCounter />
    <Character x={260} y={2280} scale={1.45} back backpack />
  </Stage>
);

const SpeechBubble = ({who, children}: {readonly who: string; readonly children: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: 'absolute',
        top: 330,
        left: 90,
        right: 90,
        background: colors.white,
        border: '8px solid #15151C',
        borderRadius: '48px 48px 48px 14px',
        padding: '28px 40px',
        transformOrigin: 'bottom center',
        opacity: interpolate(frame, [18, 22], [0, 1], clamp),
        scale: interpolate(frame, [18, 30], [0.5, 1], pop),
      }}
    >
      <div style={{fontFamily: fonts.mono, fontWeight: 700, fontSize: 32, letterSpacing: '0.1em', color: '#6B7280'}}>{who}</div>
      <div style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 92, lineHeight: 1.05, color: colors.ink}}>{children}</div>
    </div>
  );
};

const TellerSceneInner = ({label, who, question, caption}: {readonly label: string; readonly who: string; readonly question: string; readonly caption: string}) => (
  <>
    <TellerArt />
    <div style={labelStyle}>{label}</div>
    <SpeechBubble who={who}>{question}</SpeechBubble>
    <Caption text={caption} from={0.05} to={0.7} top={1480} />
  </>
);

export const IlluTeller = Interactive.create({
  Component: TellerSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    label: {type: 'string', default: '', description: 'Etiket'},
    who: {type: 'string', default: '', description: 'Konuşan'},
    question: {type: 'string', default: '', description: 'Soru'},
    caption: {type: 'string', default: '', description: 'Altyazı'},
  },
});

// ---------------------------------------------------------------- 6 · Form ve damga
const STAMP = 18;
const StampArt = ({formTitle, stamp}: {readonly formTitle: string; readonly stamp: string}) => {
  const frame = useCurrentFrame();
  const down = interpolate(frame, [0, STAMP - 2, STAMP, STAMP + 10, STAMP + 22], [-700, -120, 0, 0, -900], clamp);
  const printed = frame >= STAMP;
  return (
    <Stage zoom={interpolate(frame, [STAMP, STAMP + 3, STAMP + 10], [1, 1.04, 1], clamp)}>
      <rect width={1080} height={1920} fill="#6E4630" />
      {Array.from({length: 12}).map((_, i) => (
        <path key={i} d={`M 0 ${i * 170 + 40} q 540 ${random(`wd${i}`) * 60 - 30} 1080 0`} stroke="#5C3A27" strokeWidth={10} fill="none" />
      ))}
      <g transform="rotate(-4 540 960)">
        <rect x={150} y={420} width={780} height={1060} fill="#FBF8F1" stroke="#15151C" strokeWidth={8} />
        <text x={540} y={520} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={40} fill="#15151C">{formTitle}</text>
        {Array.from({length: 11}).map((_, i) => (
          <rect key={i} x={220} y={600 + i * 70} width={i % 3 === 2 ? 380 : 640} height={18} rx={9} fill="#D9D3C5" />
        ))}
        {printed ? (
          <g transform="rotate(-10 540 1040)" opacity={0.92}>
            <rect x={210} y={930} width={660} height={220} rx={24} fill="none" stroke="#D7263D" strokeWidth={16} />
            <text x={540} y={1025} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={62} fill="#D7263D">{stamp.split(' ').slice(0, 2).join(' ')}</text>
            <text x={540} y={1110} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={62} fill="#D7263D">{stamp.split(' ').slice(2).join(' ')}</text>
          </g>
        ) : null}
      </g>
      {/* lastik damga */}
      <g transform={`translate(540 ${1000 + down})`}>
        <rect x={-60} y={-420} width={120} height={260} rx={50} fill="#7A3B2E" stroke="#15151C" strokeWidth={9} />
        <rect x={-200} y={-170} width={400} height={90} rx={20} fill="#2C2C30" stroke="#15151C" strokeWidth={9} />
        <rect x={-210} y={-90} width={420} height={40} rx={10} fill="#D7263D" stroke="#15151C" strokeWidth={9} />
      </g>
    </Stage>
  );
};

const Flash = () => {
  const frame = useCurrentFrame();
  return <div style={{position: 'absolute', inset: 0, background: colors.red, opacity: interpolate(frame, [STAMP, STAMP + 2, STAMP + 14], [0, 0.4, 0], clamp)}} />;
};

const StampSceneInner = ({formTitle, stamp, caption}: {readonly formTitle: string; readonly stamp: string; readonly caption: string}) => (
  <>
    <StampArt formTitle={formTitle} stamp={stamp} />
    <Flash />
    <Caption text={caption} from={0.05} to={2.2} top={1520} />
  </>
);

export const IlluStamp = Interactive.create({
  Component: StampSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    formTitle: {type: 'string', default: '', description: 'Form başlığı'},
    stamp: {type: 'string', default: '', description: 'Damga (4 kelime)'},
    caption: {type: 'string', default: '', description: 'Altyazı'},
  },
});

// ---------------------------------------------------------------- 7 · Her gün bankaya yürümek
const WalkArt = () => {
  const frame = useCurrentFrame();
  return (
    <Stage>
      <DayStreetBg scroll={frame * 10} />
      <Character x={540} y={1640} scale={0.85} walk backpack mood="worried" />
    </Stage>
  );
};

const DayBadge = () => {
  const frame = useCurrentFrame();
  const day = Math.min(3, Math.floor(frame / 28) + 1);
  const local = frame % 28;
  return (
    <div
      style={{
        position: 'absolute',
        top: 300,
        right: 80,
        fontFamily: fonts.display,
        fontWeight: 900,
        fontSize: 72,
        color: colors.ink,
        background: colors.white,
        border: '8px solid #15151C',
        borderRadius: 28,
        padding: '14px 34px',
        rotate: '4deg',
        scale: day < 3 || local < 12 ? interpolate(local, [0, 8], [1.3, 1], out) : 1,
      }}
    >
      {day}. GÜN
    </div>
  );
};

const WalkSceneInner = ({caption, days = true}: {readonly caption: string; readonly days?: boolean}) => (
  <>
    <WalkArt />
    {days ? <DayBadge /> : null}
    <Caption text={caption} from={0.05} to={2.1} top={560} />
  </>
);

export const IlluWalk = Interactive.create({
  Component: WalkSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    caption: {type: 'string', default: '', description: 'Altyazı'},
    days: {type: 'boolean', default: true, description: 'Gün rozeti'},
  },
});

// ---------------------------------------------------------------- 8 · Analist ekranı: parçalama
const ROWS = ['1. gün · Şube A', '2. gün · Şube B', '3. gün · Şube C', '4. gün · Şube A', '5. gün · Şube D', '6. gün · Şube B'];

const AnalystArt = () => {
  const frame = useCurrentFrame();
  return (
    <Stage>
      <OfficeBg />
      {/* monitör */}
      <rect x={110} y={560} width={860} height={640} rx={30} fill="#1C2235" stroke="#15151C" strokeWidth={10} />
      <rect x={140} y={590} width={800} height={580} rx={16} fill="#0D1220" />
      <rect x={480} y={1200} width={120} height={140} fill="#2C2C30" stroke="#15151C" strokeWidth={8} />
      <rect x={360} y={1330} width={360} height={40} rx={14} fill="#2C2C30" stroke="#15151C" strokeWidth={8} />
      <text x={170} y={650} fontFamily="JetBrains Mono" fontWeight={700} fontSize={30} fill="#9AA3C0">NAKİT YATIRMA · TEK MÜŞTERİ</text>
      {ROWS.map((r, i) => {
        const flagged = frame > 14 + i * 7;
        return (
          <g key={r}>
            <rect x={160} y={680 + i * 78} width={760} height={62} rx={10} fill={flagged ? 'rgba(255,90,95,0.25)' : 'rgba(255,255,255,0.05)'} stroke={flagged ? '#FF5A5F' : 'transparent'} strokeWidth={4} />
            <text x={185} y={722 + i * 78} fontFamily="JetBrains Mono" fontWeight={700} fontSize={32} fill="#F5F7FF">{r}</text>
            <text x={895} y={722 + i * 78} textAnchor="end" fontFamily="JetBrains Mono" fontWeight={700} fontSize={32} fill={flagged ? '#FF5A5F' : '#F5F7FF'}>
              10.000 ₺
            </text>
          </g>
        );
      })}
      <Character x={880} y={2120} scale={1.2} hat="none" hair="#9AA0A6" glasses mustache top="#E8E4DA" tie mood="angry" />
    </Stage>
  );
};

const PatternLabel = ({children}: {readonly children: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: 'absolute',
        top: 330,
        left: 0,
        right: 0,
        textAlign: 'center',
        fontFamily: fonts.display,
        fontWeight: 900,
        fontSize: 150,
        letterSpacing: '-0.04em',
        color: colors.red,
        WebkitTextStroke: '16px #15151C',
        paintOrder: 'stroke fill',
        opacity: interpolate(frame, [22, 26], [0, 1], clamp),
        scale: interpolate(frame, [22, 34], [1.8, 1], out),
      }}
    >
      {children}
    </div>
  );
};

const AnalystSceneInner = ({label, caption}: {readonly label: string; readonly caption: string}) => (
  <>
    <AnalystArt />
    <PatternLabel>{label}</PatternLabel>
    <Caption text={caption} from={0.05} to={2.7} top={1450} />
  </>
);

export const IlluAnalyst = Interactive.create({
  Component: AnalystSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    label: {type: 'string', default: '', description: 'Kalıp adı'},
    caption: {type: 'string', default: '', description: 'Altyazı'},
  },
});

// ---------------------------------------------------------------- 9 · Gece, yatakta düşünceli
const NightArt = () => (
  <Stage zoom={1.05}>
    <RoomBg />
    <DuffelBag x={230} y={1560} w={300} />
    <DuffelBag x={860} y={1620} w={320} />
    <Character x={640} y={1330} scale={0.9} sit arms="cup" mood="worried" />
  </Stage>
);

const NightSceneInner = ({caption}: {readonly caption: string}) => (
  <>
    <NightArt />
    <Shade top={false} />
    <Caption text={caption} from={0.0} to={3.1} top={1460} />
  </>
);

export const IlluNight = Interactive.create({
  Component: NightSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    caption: {type: 'string', default: '', description: 'Altyazı'},
  },
});

// ---------------------------------------------------------------- 10 · Kapanış: SAKLA / HARCA tabelaları
const S = 0.55;
const EndArt = ({a, b}: {readonly a: string; readonly b: string}) => {
  const frame = useCurrentFrame();
  const sign = (side: 1 | -1, text: string, color: string) => {
    const hx = 540 + side * 169 * S;
    const hy = 1500 - 712 * S;
    const wob = Math.sin(frame * 0.2 + (side === 1 ? 1 : 0)) * 5;
    return (
      <g transform={`translate(${hx + side * 70} ${hy - 70}) rotate(${side * 8 + wob})`}>
        <rect x={-6} y={0} width={12} height={90} fill="#6B4A32" />
        <rect x={-150} y={-120} width={300} height={130} rx={18} fill={color} stroke="#15151C" strokeWidth={9} />
        <text x={0} y={-30} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={76} fill="#15151C">{text}</text>
      </g>
    );
  };
  return (
    <Stage>
      <NightStreetBg scroll={frame * 2} />
      <rect width={1080} height={1920} fill="rgba(11,16,32,0.45)" />
      <Character x={540} y={1500} scale={S} arms="signs" mood="smirk" />
      {sign(-1, a, colors.lime)}
      {sign(1, b, colors.red)}
    </Stage>
  );
};

const Fade = ({at, children, style}: {readonly at: number; readonly children: React.ReactNode; readonly style: React.CSSProperties}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{...style, opacity: interpolate(frame, [at, at + 8], [0, 1], clamp), translate: interpolate(frame, [at, at + 12], ['0px 30px', '0px 0px'], out)}}>
      {children}
    </div>
  );
};

type EndProps = {
  readonly kicker: string;
  readonly part: string;
  readonly tease: string;
  readonly optionA: string;
  readonly optionB: string;
  readonly cta: string;
  readonly follow: string;
};

const EndSceneInner = ({kicker, part, tease, optionA, optionB, cta, follow}: EndProps) => (
  <>
    <EndArt a={optionA} b={optionB} />
    <div style={{position: 'absolute', top: 250, left: 70, right: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, textAlign: 'center'}}>
      <div style={{fontFamily: fonts.mono, fontWeight: 700, fontSize: 36, letterSpacing: '0.2em', color: colors.muted}}>{kicker}</div>
      <Fade at={2} style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 160, lineHeight: 0.95, letterSpacing: '-0.05em', color: colors.white}}>
        {part}
      </Fade>
      <Fade at={18} style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 72, lineHeight: 1.1, color: colors.red, WebkitTextStroke: '10px #15151C', paintOrder: 'stroke fill'}}>
        {tease}
      </Fade>
    </div>
    <div style={{position: 'absolute', top: 1470, left: 70, right: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, textAlign: 'center'}}>
      <Fade at={40} style={{fontFamily: fonts.display, fontWeight: 800, fontSize: 54, lineHeight: 1.2, color: colors.white, WebkitTextStroke: '10px #15151C', paintOrder: 'stroke fill'}}>
        {cta}
      </Fade>
      <Fade at={60} style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 58, color: colors.ink, background: colors.white, border: '6px solid #15151C', borderRadius: 999, padding: '18px 56px'}}>
        {follow}
      </Fade>
    </div>
  </>
);

export const IlluEnd = Interactive.create({
  Component: EndSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    kicker: {type: 'string', default: '', description: 'Seri adı'},
    part: {type: 'string', default: '', description: 'Bölüm'},
    tease: {type: 'string', default: '', description: 'Merak cümlesi'},
    optionA: {type: 'string', default: '', description: 'Tabela A'},
    optionB: {type: 'string', default: '', description: 'Tabela B'},
    cta: {type: 'string', default: '', description: 'Yorum çağrısı'},
    follow: {type: 'string', default: '', description: 'Takip çağrısı'},
  },
});
