import {Easing, interpolate, Interactive, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors, fonts} from '../../theme';
import {Glow} from '../Glow';
import {Headline} from '../Headline';

type Props = {
  readonly label: string;
  readonly hook: string;
  /** Sayacın ulaşacağı süre (saniye). */
  readonly seconds: number;
};

// 0–2 sn: Kanca. Büyük soru + kırmızı, hızla artan sorgu sayacı.
const Timer = ({seconds}: {readonly seconds: number}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const value = interpolate(frame, [4, 1.6 * fps], [0, seconds], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  return (
    <div
      style={{
        fontFamily: fonts.mono,
        fontWeight: 700,
        fontSize: 210,
        color: colors.red,
        letterSpacing: '-0.04em',
        textShadow: `0 0 80px ${colors.red}88`,
        // Sayaç dolarken hafif titreme: "çok yavaş!" hissi.
        translate: `${Math.sin(frame * 2.3) * (value / seconds) * 6}px 0px`,
        scale: interpolate(frame, [0, 8], [0.6, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.34, 1.56, 0.64, 1),
        }),
      }}
    >
      {value.toFixed(1)}s
    </div>
  );
};

const HookSceneInner = ({label, hook, seconds}: Props) => (
  <>
    <Glow from={colors.red} to={colors.violet} />
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 50, padding: '0 90px'}}>
      <div
        style={{
          fontFamily: fonts.display,
          fontWeight: 800,
          fontSize: 44,
          letterSpacing: '0.18em',
          color: colors.lime,
          padding: '14px 30px',
          border: `3px solid ${colors.lime}`,
          borderRadius: 999,
        }}
      >
        {label}
      </div>
      <Headline
        name="Kanca"
        style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 132, color: colors.white, textAlign: 'center'}}
      >
        {hook}
      </Headline>
      <Timer seconds={seconds} />
    </div>
  </>
);

export const HookScene = Interactive.create({
  Component: HookSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    label: {type: 'string', default: '', description: 'Üst etiket'},
    hook: {type: 'string', default: '', description: 'Kanca cümlesi'},
    seconds: {type: 'number', default: 8.2, min: 0, step: 0.1, description: 'Sayaç (sn)', hiddenFromList: false},
  },
});
