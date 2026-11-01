import {interpolate, Interactive, useCurrentFrame} from 'remotion';
import {Glow} from '../reel/Glow';
import {colors, fonts} from '../theme';
import {clamp, out, pop} from './anim';

type Props = {
  readonly kicker: string;
  readonly part: string;
  readonly tease: string;
  readonly optionA: string;
  readonly optionB: string;
  readonly cta: string;
  readonly follow: string;
};

// Kapanış: açık döngü (Bölüm 2), yorum tetikleyici seçim ve takip çağrısı.
const Choice = ({children, at, color}: {readonly children: string; readonly at: number; readonly color: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        flex: 1,
        textAlign: 'center',
        fontFamily: fonts.display,
        fontWeight: 900,
        fontSize: 84,
        color: colors.ink,
        background: color,
        borderRadius: 32,
        padding: '30px 0',
        opacity: interpolate(frame, [at, at + 4], [0, 1], clamp),
        scale: interpolate(frame, [at, at + 12], [0.5, 1], pop) * (1 + Math.sin(Math.max(0, frame - at - 12) / 6) * 0.025),
      }}
    >
      {children}
    </div>
  );
};

const Fade = ({children, at, style}: {readonly children: React.ReactNode; readonly at: number; readonly style: React.CSSProperties}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        ...style,
        opacity: interpolate(frame, [at, at + 8], [0, 1], clamp),
        translate: interpolate(frame, [at, at + 12], ['0px 30px', '0px 0px'], out),
      }}
    >
      {children}
    </div>
  );
};

const Part = ({children}: {readonly children: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        fontFamily: fonts.display,
        fontWeight: 900,
        fontSize: 170,
        lineHeight: 0.95,
        letterSpacing: '-0.05em',
        color: colors.white,
        textAlign: 'center',
        scale: interpolate(frame, [4, 18], [1.5, 1], out),
        opacity: interpolate(frame, [4, 8], [0, 1], clamp),
      }}
    >
      {children}
    </div>
  );
};

const EndSceneInner = ({kicker, part, tease, optionA, optionB, cta, follow}: Props) => (
  <>
    <Glow from={colors.red} to={colors.violet} />
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 50, padding: '0 90px', width: '100%'}}>
      <div style={{fontFamily: fonts.mono, fontWeight: 700, fontSize: 36, letterSpacing: '0.2em', color: colors.muted}}>{kicker}</div>
      <Part>{part}</Part>
      <Fade at={20} style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 78, color: colors.red, textAlign: 'center', lineHeight: 1.1}}>
        {tease}
      </Fade>
      <div style={{display: 'flex', gap: 30, width: '100%'}}>
        <Choice at={36} color={colors.lime}>{optionA}</Choice>
        <Choice at={42} color={colors.red}>{optionB}</Choice>
      </div>
      <Fade at={52} style={{fontFamily: fonts.display, fontWeight: 800, fontSize: 56, color: colors.white, textAlign: 'center', lineHeight: 1.2}}>
        {cta}
      </Fade>
      <Fade
        at={70}
        style={{
          fontFamily: fonts.display,
          fontWeight: 900,
          fontSize: 60,
          color: colors.ink,
          background: colors.white,
          borderRadius: 999,
          padding: '22px 60px',
        }}
      >
        {follow}
      </Fade>
    </div>
  </>
);

export const EndScene = Interactive.create({
  Component: EndSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    kicker: {type: 'string', default: '', description: 'Seri adı'},
    part: {type: 'string', default: '', description: 'Bölüm yazısı'},
    tease: {type: 'string', default: '', description: 'Merak cümlesi'},
    optionA: {type: 'string', default: '', description: 'Seçenek A'},
    optionB: {type: 'string', default: '', description: 'Seçenek B'},
    cta: {type: 'string', default: '', description: 'Yorum çağrısı'},
    follow: {type: 'string', default: '', description: 'Takip çağrısı'},
  },
});
