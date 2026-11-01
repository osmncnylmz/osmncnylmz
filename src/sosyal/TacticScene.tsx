import {Easing, interpolate, Interactive, useCurrentFrame} from 'remotion';
import {Glow} from '../reel/Glow';
import {Headline} from '../reel/Headline';
import {colors, fonts} from '../theme';

type Props = {
  readonly step: string;
  readonly title: string;
  readonly quote: string;
  readonly lesson: string;
  readonly accent: string;
};

// Taktik sahnesi: "TAKTİK 1" etiketi + taktik adı + dolandırıcının ağzından mesaj balonu + ders.
const Tag = ({step, accent}: {readonly step: string; readonly accent: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        alignSelf: 'flex-start',
        fontFamily: fonts.display,
        fontWeight: 900,
        fontSize: 48,
        letterSpacing: '0.16em',
        color: colors.ink,
        background: accent,
        padding: '14px 30px',
        borderRadius: 999,
        translate: interpolate(frame, [0, 10], ['-300px 0px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      TAKTİK {step}
    </div>
  );
};

const Bubble = ({children}: {readonly children: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        alignSelf: 'flex-start',
        maxWidth: '92%',
        fontFamily: fonts.display,
        fontWeight: 800,
        fontSize: 62,
        lineHeight: 1.2,
        color: colors.white,
        background: colors.inkSoft,
        border: '3px solid rgba(255,255,255,0.14)',
        padding: '36px 44px',
        borderRadius: '48px 48px 48px 12px',
        boxShadow: '0 30px 70px rgba(0,0,0,0.4)',
        transformOrigin: 'bottom left',
        opacity: interpolate(frame, [14, 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        scale: interpolate(frame, [14, 26], [0.6, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.34, 1.56, 0.64, 1),
        }),
      }}
    >
      {children}
    </div>
  );
};

const Lesson = ({children, accent}: {readonly children: string; readonly accent: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        fontFamily: fonts.display,
        fontWeight: 900,
        fontSize: 72,
        lineHeight: 1.15,
        color: accent,
        opacity: interpolate(frame, [40, 48], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        translate: interpolate(frame, [40, 52], ['0px 40px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      → {children}
    </div>
  );
};

const TacticSceneInner = ({step, title, quote, lesson, accent}: Props) => (
  <>
    <Glow from={accent} to={colors.violet} />
    <div style={{display: 'flex', flexDirection: 'column', gap: 54, padding: '0 90px', width: '100%'}}>
      <Tag step={step} accent={accent} />
      <Headline
        name="Taktik adı"
        delay={0.1}
        style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 150, color: colors.white}}
      >
        {title}
      </Headline>
      <Bubble>{quote}</Bubble>
      <Lesson accent={accent}>{lesson}</Lesson>
    </div>
  </>
);

export const TacticScene = Interactive.create({
  Component: TacticSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    step: {type: 'string', default: '1', description: 'Taktik no'},
    title: {type: 'string', default: '', description: 'Taktik adı'},
    quote: {type: 'string', default: '', description: 'Dolandırıcının mesajı'},
    lesson: {type: 'string', default: '', description: 'Ders'},
    accent: {type: 'string', default: '#C6F432', description: 'Vurgu rengi'},
  },
});
