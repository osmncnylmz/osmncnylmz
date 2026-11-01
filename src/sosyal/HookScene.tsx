import {Easing, interpolate, Interactive, useCurrentFrame, useVideoConfig} from 'remotion';
import {Glow} from '../reel/Glow';
import {Headline} from '../reel/Headline';
import {colors, fonts} from '../theme';

type Props = {
  readonly line1: string;
  readonly line2: string;
  readonly punchSize?: number;
};

// 0–2 sn: Kanca. Beklentiyi kıran iki satır: önce tanıdık fikir, sonra tokat gibi ikinci satır.
const Punch = ({children, size}: {readonly children: string; readonly size: number}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const start = 0.55 * fps;
  return (
    <div
      style={{
        fontFamily: fonts.display,
        fontWeight: 900,
        fontSize: size,
        lineHeight: 1.05,
        maxWidth: '100%',
        boxSizing: 'border-box',
        letterSpacing: '-0.04em',
        color: colors.ink,
        background: colors.red,
        padding: '18px 36px 26px',
        borderRadius: 28,
        textAlign: 'center',
        opacity: interpolate(frame, [start, start + 3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        scale: interpolate(frame, [start, start + 10], [1.8, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.34, 1.56, 0.64, 1),
        }),
        rotate: interpolate(frame, [start, start + 10], ['8deg', '-3deg'], {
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

const HookSceneInner = ({line1, line2, punchSize = 130}: Props) => (
  <>
    <Glow from={colors.red} to={colors.violet} />
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 60, padding: '0 90px', width: '100%', boxSizing: 'border-box'}}>
      <Headline
        name="Kanca 1"
        style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 120, color: colors.white, textAlign: 'center', width: '100%'}}
      >
        {line1}
      </Headline>
      <Punch size={punchSize}>{line2}</Punch>
    </div>
  </>
);

export const HookScene = Interactive.create({
  Component: HookSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    line1: {type: 'string', default: '', description: 'Kanca 1. satır'},
    line2: {type: 'string', default: '', description: 'Kanca 2. satır (vurgu)'},
    punchSize: {type: 'number', default: 130, min: 60, step: 2, description: 'Vurgu boyutu', hiddenFromList: false},
  },
});
