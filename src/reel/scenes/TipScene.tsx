import {Easing, interpolate, Interactive, useCurrentFrame} from 'remotion';
import {colors, fonts} from '../../theme';
import {CodeCard} from '../CodeCard';
import {Glow} from '../Glow';
import {Headline} from '../Headline';

type Props = {
  readonly step: string;
  readonly title: string;
  readonly code: string;
  readonly caption: string;
  readonly accent: string;
};

// Numaralı ipucu sahnesi: rozet + başlık + daktilo kod kartı + alt açıklama.
const StepBadge = ({step, accent}: {readonly step: string; readonly accent: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        width: 170,
        height: 170,
        borderRadius: 48,
        background: accent,
        color: colors.ink,
        fontFamily: fonts.display,
        fontWeight: 900,
        fontSize: 110,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        scale: interpolate(frame, [0, 12], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.34, 1.56, 0.64, 1),
        }),
        rotate: interpolate(frame, [0, 12], ['-90deg', '-6deg'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      {step}
    </div>
  );
};

const Caption = ({children, accent}: {readonly children: string; readonly accent: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        fontFamily: fonts.display,
        fontWeight: 800,
        fontSize: 64,
        color: accent,
        textAlign: 'center',
        opacity: interpolate(frame, [42, 50], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        translate: interpolate(frame, [42, 54], ['0px 40px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      {children}
    </div>
  );
};

const TipSceneInner = ({step, title, code, caption, accent}: Props) => (
  <>
    <Glow from={accent} to={colors.violet} />
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: 56, padding: '0 90px', width: '100%'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 44}}>
        <StepBadge step={step} accent={accent} />
        <Headline
          name="Başlık"
          delay={0.15}
          style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 118, color: colors.white, flex: 1}}
        >
          {title}
        </Headline>
      </div>
      <CodeCard code={code} delay={0.5} />
      <Caption accent={accent}>{caption}</Caption>
    </div>
  </>
);

export const TipScene = Interactive.create({
  Component: TipSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    step: {type: 'string', default: '1', description: 'Adım numarası'},
    title: {type: 'string', default: '', description: 'Başlık'},
    code: {type: 'string', default: '', description: 'Kod'},
    caption: {type: 'string', default: '', description: 'Alt açıklama'},
    accent: {type: 'string', default: '#C6F432', description: 'Vurgu rengi'},
  },
});
