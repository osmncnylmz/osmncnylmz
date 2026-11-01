import {interpolate, Interactive, useCurrentFrame} from 'remotion';
import {Glow} from '../reel/Glow';
import {Headline} from '../reel/Headline';
import {colors, fonts} from '../theme';
import {clamp} from './anim';

type Props = {
  readonly setup: string;
  readonly stamp: string;
  readonly sub: string;
};

// Kırmızı "damga": dosyana işlenen bildirim. Basıldığı an ekran kısa bir kırmızı flaş yapar.
const STAMP = 16;

const Stamp = ({children}: {readonly children: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        fontFamily: fonts.display,
        fontWeight: 900,
        fontSize: 104,
        lineHeight: 1.02,
        letterSpacing: '-0.02em',
        textAlign: 'center',
        color: colors.red,
        border: `10px solid ${colors.red}`,
        borderRadius: 30,
        padding: '30px 40px',
        rotate: '-6deg',
        opacity: interpolate(frame, [STAMP, STAMP + 2], [0, 1], clamp),
        scale: interpolate(frame, [STAMP, STAMP + 7], [2.4, 1], {...clamp}),
      }}
    >
      {children}
    </div>
  );
};

const Flash = () => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: colors.red,
        opacity: interpolate(frame, [STAMP + 6, STAMP + 8, STAMP + 18], [0, 0.35, 0], clamp),
      }}
    />
  );
};

const Sub = ({children}: {readonly children: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        fontFamily: fonts.display,
        fontWeight: 800,
        fontSize: 64,
        color: colors.white,
        textAlign: 'center',
        opacity: interpolate(frame, [36, 44], [0, 1], clamp),
      }}
    >
      {children}
    </div>
  );
};

const FlagSceneInner = ({setup, stamp, sub}: Props) => (
  <>
    <Glow from={colors.red} to={colors.inkSoft} />
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 80, padding: '0 90px'}}>
      <Headline name="Kurulum" style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 110, color: colors.white, textAlign: 'center'}}>
        {setup}
      </Headline>
      <Stamp>{stamp}</Stamp>
      <Sub>{sub}</Sub>
    </div>
    <Flash />
  </>
);

export const FlagScene = Interactive.create({
  Component: FlagSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    setup: {type: 'string', default: '', description: 'Kurulum'},
    stamp: {type: 'string', default: '', description: 'Damga yazısı'},
    sub: {type: 'string', default: '', description: 'Alt açıklama'},
  },
});
