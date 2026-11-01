import {interpolate, Interactive, useCurrentFrame} from 'remotion';
import {Glow} from '../reel/Glow';
import {Headline} from '../reel/Headline';
import {colors, fonts} from '../theme';
import {clamp, out} from './anim';

type Props = {
  readonly question: string;
  readonly lineLabel: string;
};

// "Küçük küçük yatırırsan?" — eşik çizgisinin hemen altında kalan, birbirinin aynısı yatırmalar.
const Bars = ({lineLabel}: {readonly lineLabel: string}) => {
  const frame = useCurrentFrame();
  const bars = 6;
  return (
    <div style={{position: 'relative', width: '100%', height: 560}}>
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 0,
          right: 0,
          borderTop: `5px dashed ${colors.red}`,
          opacity: interpolate(frame, [10, 16], [0, 1], clamp),
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: -16,
          right: 0,
          fontFamily: fonts.mono,
          fontWeight: 700,
          fontSize: 32,
          color: colors.red,
          opacity: interpolate(frame, [10, 16], [0, 1], clamp),
        }}
      >
        {lineLabel}
      </div>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', gap: 22}}>
        {Array.from({length: bars}).map((_, i) => {
          const start = 18 + i * 6;
          return (
            <div
              key={i}
              style={{
                flex: 1,
                height: `${interpolate(frame, [start, start + 10], [0, 88], out)}%`,
                background: colors.white,
                borderRadius: '18px 18px 0 0',
                display: 'flex',
                justifyContent: 'center',
                paddingTop: 20,
                fontFamily: fonts.mono,
                fontWeight: 700,
                fontSize: 30,
                color: colors.ink,
              }}
            >
              {i + 1}. gün
            </div>
          );
        })}
      </div>
    </div>
  );
};

const SplitSceneInner = ({question, lineLabel}: Props) => (
  <>
    <Glow from={colors.violet} to={colors.cyan} />
    <div style={{display: 'flex', flexDirection: 'column', gap: 100, padding: '0 90px', width: '100%'}}>
      <Headline name="Soru" style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 112, color: colors.white}}>
        {question}
      </Headline>
      <Bars lineLabel={lineLabel} />
    </div>
  </>
);

export const SplitScene = Interactive.create({
  Component: SplitSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    question: {type: 'string', default: '', description: 'Soru'},
    lineLabel: {type: 'string', default: '', description: 'Eşik etiketi'},
  },
});
