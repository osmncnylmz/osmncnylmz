import {interpolate, Interactive, useCurrentFrame} from 'remotion';
import {colors, fonts} from '../theme';
import {clamp, out, tl} from './anim';

type Props = {
  readonly label: string;
  readonly cashLabel: string;
  readonly bankLabel: string;
  readonly spentLabel: string;
};

// Ara durum kartı: sayılar karışık rakamlardan "yerine oturur", şüphe çubuğu dolar.
const Row = ({label, value, at, color}: {readonly label: string; readonly value: number; readonly at: number; readonly color: string}) => {
  const frame = useCurrentFrame();
  const shown = frame < at + 10 ? value * (0.6 + 0.4 * Math.abs(Math.sin(frame * 1.7))) : value;
  return (
    <div
      style={{
        borderBottom: '3px solid rgba(255,255,255,0.12)',
        paddingBottom: 30,
        opacity: interpolate(frame, [at, at + 6], [0, 1], clamp),
        translate: interpolate(frame, [at, at + 12], ['0px 30px', '0px 0px'], out),
      }}
    >
      <div style={{fontFamily: fonts.mono, fontWeight: 700, fontSize: 34, letterSpacing: '0.12em', color: colors.muted}}>{label}</div>
      <div style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 108, color}}>{tl(shown)}</div>
    </div>
  );
};

const Suspicion = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{opacity: interpolate(frame, [30, 36], [0, 1], clamp)}}>
      <div style={{fontFamily: fonts.mono, fontWeight: 700, fontSize: 34, letterSpacing: '0.12em', color: colors.muted}}>ŞÜPHE</div>
      <div style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 108, color: colors.red}}>%75</div>
      <div style={{height: 26, borderRadius: 13, background: 'rgba(255,255,255,0.12)'}}>
        <div style={{height: '100%', borderRadius: 13, background: colors.red, width: `${interpolate(frame, [34, 54], [0, 75], out)}%`}} />
      </div>
    </div>
  );
};

const StatusSceneInner = ({label, cashLabel, bankLabel, spentLabel}: Props) => (
  <>
    <div style={{display: 'flex', flexDirection: 'column', gap: 50, padding: '0 90px', width: '100%'}}>
      <div style={{fontFamily: fonts.mono, fontWeight: 700, fontSize: 40, letterSpacing: '0.18em', color: colors.muted, textAlign: 'center'}}>
        {label}
      </div>
      <Row label={cashLabel} value={9_940_000} at={4} color={colors.white} />
      <Row label={bankLabel} value={60_000} at={16} color={colors.white} />
      <Suspicion />
      <div style={{fontFamily: fonts.display, fontWeight: 800, fontSize: 56, color: colors.white, textAlign: 'center'}}>
        {spentLabel} <span style={{color: colors.lime}}>0 ₺</span>
      </div>
    </div>
  </>
);

export const StatusScene = Interactive.create({
  Component: StatusSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    label: {type: 'string', default: '', description: 'Etiket'},
    cashLabel: {type: 'string', default: '', description: 'Nakit etiketi'},
    bankLabel: {type: 'string', default: '', description: 'Banka etiketi'},
    spentLabel: {type: 'string', default: '', description: 'Harcanan etiketi'},
  },
});
