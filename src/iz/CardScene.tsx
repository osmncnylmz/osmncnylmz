import {interpolate, Interactive, useCurrentFrame} from 'remotion';
import {Glow} from '../reel/Glow';
import {Headline} from '../reel/Headline';
import {colors, fonts} from '../theme';
import {clamp, out} from './anim';

type Props = {
  readonly label: string;
  readonly headline: string;
  readonly highlight: string;
  readonly sub: string;
  readonly glow: string;
  readonly size?: number;
};

// Genel amaçlı tipografi kartı: küçük etiket, dev başlık, vurgulu satır, alt açıklama.
const Highlight = ({children, size}: {readonly children: string; readonly size: number}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        fontFamily: fonts.display,
        fontWeight: 900,
        fontSize: size,
        lineHeight: 0.95,
        letterSpacing: '-0.05em',
        color: colors.red,
        textShadow: `0 0 90px ${colors.red}66`,
        opacity: interpolate(frame, [10, 14], [0, 1], clamp),
        scale: interpolate(frame, [10, 22], [1.6, 1], out),
      }}
    >
      {children}
    </div>
  );
};

const Sub = ({children}: {readonly children: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        fontFamily: fonts.display,
        fontWeight: 800,
        fontSize: 60,
        lineHeight: 1.2,
        color: colors.white,
        opacity: interpolate(frame, [26, 34], [0, 1], clamp),
        translate: interpolate(frame, [26, 38], ['0px 30px', '0px 0px'], out),
      }}
    >
      {children}
    </div>
  );
};

const CardSceneInner = ({label, headline, highlight, sub, glow, size = 190}: Props) => (
  <>
    <Glow from={glow} to={colors.violet} />
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40, padding: '0 90px', textAlign: 'center'}}>
      {label ? (
        <div style={{fontFamily: fonts.mono, fontWeight: 700, fontSize: 40, letterSpacing: '0.18em', color: colors.muted}}>{label}</div>
      ) : null}
      {headline ? (
        <Headline name="Başlık" style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 120, color: colors.white}}>
          {headline}
        </Headline>
      ) : null}
      {highlight ? <Highlight size={size}>{highlight}</Highlight> : null}
      {sub ? <Sub>{sub}</Sub> : null}
    </div>
  </>
);

export const CardScene = Interactive.create({
  Component: CardSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    label: {type: 'string', default: '', description: 'Üst etiket'},
    headline: {type: 'string', default: '', description: 'Başlık'},
    highlight: {type: 'string', default: '', description: 'Vurgulu dev yazı'},
    sub: {type: 'string', default: '', description: 'Alt açıklama'},
    glow: {type: 'string', default: '#FF5A5F', description: 'Arka plan ışığı'},
    size: {type: 'number', default: 190, min: 60, step: 2, description: 'Vurgu boyutu', hiddenFromList: false},
  },
});
