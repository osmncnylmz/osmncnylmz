import {Easing, interpolate, Interactive, useCurrentFrame} from 'remotion';
import {colors, fonts} from '../../theme';
import {Glow} from '../Glow';
import {Headline} from '../Headline';

type Props = {
  readonly before: string;
  readonly after: string;
  readonly cta: string;
};

// Önce/sonra çubukları: kırmızı çubuk dolu kalır, yeşil çubuk neredeyse sıfıra iner.
const Bars = ({before, after}: {readonly before: string; readonly after: string}) => {
  const frame = useCurrentFrame();
  const label = {fontFamily: fonts.display, fontWeight: 800, fontSize: 52, color: colors.muted};
  const value = {fontFamily: fonts.mono, fontWeight: 700, fontSize: 96};

  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 50, width: '100%'}}>
      <div>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <span style={label}>Önce</span>
          <span
            style={{
              ...value,
              color: colors.red,
              textDecoration: 'line-through',
              textDecorationThickness: interpolate(frame, [30, 40], [0, 10], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            {before}
          </span>
        </div>
        <div style={{height: 56, borderRadius: 28, background: 'rgba(255,255,255,0.1)', marginTop: 16}}>
          <div
            style={{
              height: '100%',
              borderRadius: 28,
              background: colors.red,
              width: `${interpolate(frame, [4, 20], [0, 100], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              })}%`,
            }}
          />
        </div>
      </div>
      <div>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <span style={label}>Sonra</span>
          <span
            style={{
              ...value,
              color: colors.lime,
              opacity: interpolate(frame, [24, 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
              scale: interpolate(frame, [24, 36], [1.6, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.34, 1.56, 0.64, 1),
              }),
            }}
          >
            {after}
          </span>
        </div>
        <div style={{height: 56, borderRadius: 28, background: 'rgba(255,255,255,0.1)', marginTop: 16}}>
          <div
            style={{
              height: '100%',
              borderRadius: 28,
              background: colors.lime,
              width: `${interpolate(frame, [14, 32], [0, 2], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })}%`,
              minWidth: interpolate(frame, [14, 20], [0, 56], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            }}
          />
        </div>
      </div>
    </div>
  );
};

const Cta = ({children}: {readonly children: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        fontFamily: fonts.display,
        fontWeight: 900,
        fontSize: 72,
        color: colors.ink,
        background: colors.lime,
        padding: '30px 56px',
        borderRadius: 999,
        textAlign: 'center',
        opacity: interpolate(frame, [44, 52], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        // Hafif "nefes alan" buton: dikkati CTA'da tutar.
        scale: interpolate(frame, [44, 56], [0.7, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.34, 1.56, 0.64, 1),
        }) * (1 + Math.sin(Math.max(0, frame - 56) / 5) * 0.03),
      }}
    >
      {children}
    </div>
  );
};

const ResultSceneInner = ({before, after, cta}: Props) => (
  <>
    <Glow from={colors.lime} to={colors.cyan} />
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 80, padding: '0 90px', width: '100%'}}>
      <Headline
        name="Sonuç başlığı"
        style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 124, color: colors.white, textAlign: 'center'}}
      >
        Sonuç:
      </Headline>
      <Bars before={before} after={after} />
      <Cta>{cta}</Cta>
    </div>
  </>
);

export const ResultScene = Interactive.create({
  Component: ResultSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    before: {type: 'string', default: '', description: 'Önceki süre'},
    after: {type: 'string', default: '', description: 'Sonraki süre'},
    cta: {type: 'string', default: '', description: 'Harekete geçirici mesaj'},
  },
});
