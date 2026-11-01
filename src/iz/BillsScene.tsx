import {interpolate, Interactive, useCurrentFrame} from 'remotion';
import {Glow} from '../reel/Glow';
import {colors, fonts} from '../theme';
import {clamp, out, pop} from './anim';

type Props = {
  readonly label: string;
  readonly first: string;
  readonly second: string;
};

// Problem 1: önce tek banknot, sonra ekranı dolduran banknot ızgarası.
const Bill = ({size}: {readonly size: number}) => (
  <div
    style={{
      width: size * 2,
      height: size,
      borderRadius: size * 0.12,
      background: '#5FAF7A',
      border: `${Math.max(2, size * 0.06)}px solid #2F6B45`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxSizing: 'border-box',
    }}
  >
    <div style={{width: size * 0.5, height: size * 0.5, borderRadius: '50%', border: `${Math.max(2, size * 0.05)}px solid #2F6B45`}} />
  </div>
);

const Grid = () => {
  const frame = useCurrentFrame();
  const cols = 10;
  const rows = 14;
  const visible = Math.floor(interpolate(frame, [36, 66], [0, cols * rows], clamp));
  return (
    <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 10}}>
      {Array.from({length: cols * rows}).map((_, i) => (
        <div key={i} style={{opacity: i < visible ? 1 : 0.08}}>
          <Bill size={36} />
        </div>
      ))}
    </div>
  );
};

const Single = ({children}: {readonly children: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 40,
        opacity: interpolate(frame, [30, 36], [1, 0], clamp),
        scale: interpolate(frame, [0, 12], [0.4, 1], pop),
      }}
    >
      <Bill size={180} />
      <div style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 92, color: colors.white}}>{children}</div>
    </div>
  );
};

const Many = ({children}: {readonly children: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 50,
        opacity: interpolate(frame, [34, 40], [0, 1], clamp),
      }}
    >
      <Grid />
      <div
        style={{
          fontFamily: fonts.display,
          fontWeight: 900,
          fontSize: 86,
          lineHeight: 1.1,
          color: colors.white,
          textAlign: 'center',
          padding: '0 80px',
          translate: interpolate(frame, [40, 52], ['0px 30px', '0px 0px'], out),
        }}
      >
        {children}
      </div>
    </div>
  );
};

const BillsSceneInner = ({label, first, second}: Props) => (
  <>
    <Glow from={colors.lime} to={colors.cyan} />
    <div style={{position: 'absolute', top: 290, width: '100%', textAlign: 'center', fontFamily: fonts.mono, fontWeight: 700, fontSize: 40, letterSpacing: '0.18em', color: colors.muted}}>
      {label}
    </div>
    <Single>{first}</Single>
    <Many>{second}</Many>
  </>
);

export const BillsScene = Interactive.create({
  Component: BillsSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    label: {type: 'string', default: '', description: 'Üst etiket'},
    first: {type: 'string', default: '', description: 'Tek banknot yazısı'},
    second: {type: 'string', default: '', description: 'Izgara yazısı'},
  },
});
