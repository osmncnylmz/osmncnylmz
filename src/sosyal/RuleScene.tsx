import {Easing, interpolate, Interactive, useCurrentFrame} from 'remotion';
import {Glow} from '../reel/Glow';
import {colors, fonts} from '../theme';

type Props = {
  readonly label: string;
  readonly step1: string;
  readonly step2: string;
  readonly step3: string;
};

// Tek cümlelik kural: üç kelime sırayla "damga" gibi basılır.
const Stamp = ({children, at, color}: {readonly children: string; readonly at: number; readonly color: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        fontFamily: fonts.display,
        fontWeight: 900,
        fontSize: 170,
        lineHeight: 1,
        letterSpacing: '-0.04em',
        color,
        opacity: interpolate(frame, [at, at + 3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        scale: interpolate(frame, [at, at + 9], [2.2, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.22, 1, 0.36, 1),
        }),
      }}
    >
      {children}
    </div>
  );
};

const RuleSceneInner = ({label, step1, step2, step3}: Props) => (
  <>
    <Glow from={colors.lime} to={colors.violet} />
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 48, padding: '0 90px', textAlign: 'center'}}>
      <div style={{fontFamily: fonts.display, fontWeight: 800, fontSize: 56, letterSpacing: '0.2em', color: colors.muted}}>
        {label}
      </div>
      <Stamp at={6} color={colors.red}>{step1}</Stamp>
      <Stamp at={22} color="#FFC542">{step2}</Stamp>
      <Stamp at={38} color={colors.lime}>{step3}</Stamp>
    </div>
  </>
);

export const RuleScene = Interactive.create({
  Component: RuleSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    label: {type: 'string', default: '', description: 'Üst etiket'},
    step1: {type: 'string', default: '', description: '1. kelime'},
    step2: {type: 'string', default: '', description: '2. kelime'},
    step3: {type: 'string', default: '', description: '3. kelime'},
  },
});
