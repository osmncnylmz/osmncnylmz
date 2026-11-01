import {Easing, interpolate, Interactive, useCurrentFrame} from 'remotion';
import {colors, fonts} from '../../theme';
import {Glow} from '../Glow';
import {Headline} from '../Headline';

type Props = {
  readonly intro: string;
  readonly big: string;
  readonly outro: string;
};

// 2–4.5 sn: Vaat. Dev "200×" yazısı yaylanarak gelir.
const BigNumber = ({children}: {readonly children: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        fontFamily: fonts.display,
        fontWeight: 900,
        fontSize: 380,
        lineHeight: 1,
        letterSpacing: '-0.06em',
        color: colors.lime,
        textShadow: `0 0 120px ${colors.lime}66`,
        scale: interpolate(frame, [6, 22], [0.3, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.34, 1.56, 0.64, 1),
        }),
        rotate: interpolate(frame, [6, 22], ['-12deg', '0deg'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        opacity: interpolate(frame, [6, 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
      }}
    >
      {children}
    </div>
  );
};

const PromiseSceneInner = ({intro, big, outro}: Props) => (
  <>
    <Glow from={colors.violet} to={colors.cyan} />
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30, padding: '0 90px', textAlign: 'center'}}>
      <Headline name="Giriş" style={{fontFamily: fonts.display, fontWeight: 800, fontSize: 96, color: colors.white}}>
        {intro}
      </Headline>
      <BigNumber>{big}</BigNumber>
      <Headline
        name="Çıkış"
        delay={0.8}
        style={{fontFamily: fonts.display, fontWeight: 800, fontSize: 96, color: colors.white}}
      >
        {outro}
      </Headline>
    </div>
  </>
);

export const PromiseScene = Interactive.create({
  Component: PromiseSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    intro: {type: 'string', default: '', description: 'Üst satır'},
    big: {type: 'string', default: '', description: 'Dev yazı'},
    outro: {type: 'string', default: '', description: 'Alt satır'},
  },
});
