import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors, fonts} from '../theme';
import {clamp, tl} from './anim';

// Videonun tamamında üstte duran "oyun" göstergesi: NAKİT / BANKADA / ŞÜPHE.
// Değerler videonun genel zamanına (saniye) göre değişir; sahneler bunu bilmek zorunda değil.
const Stat = ({label, value, color}: {readonly label: string; readonly value: string; readonly color: string}) => (
  <div
    style={{
      flex: 1,
      background: 'rgba(5,8,18,0.82)',
      border: '2px solid rgba(255,255,255,0.12)',
      borderRadius: 22,
      padding: '14px 20px',
    }}
  >
    <div style={{fontFamily: fonts.mono, fontWeight: 700, fontSize: 24, letterSpacing: '0.12em', color: colors.muted}}>
      {label}
    </div>
    <div style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 40, color, whiteSpace: 'nowrap'}}>{value}</div>
  </div>
);

export const Hud = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = (sec: number) => sec * fps;

  const banked = interpolate(frame, [s(19.5), s(21.5)], [0, 60000], clamp);
  const cash = 10_000_000 - banked;
  const suspicion = interpolate(frame, [s(16.6), s(17.3), s(22.8), s(23.5)], [0, 40, 40, 75], clamp);

  return (
    <div
      style={{
        position: 'absolute',
        top: 108,
        left: 60,
        right: 60,
        display: 'flex',
        gap: 14,
        opacity: interpolate(frame, [s(0.3), s(0.6), s(27.8), s(28.1)], [0, 1, 1, 0], clamp),
      }}
    >
      <Stat label="NAKİT" value={tl(cash)} color={colors.white} />
      <Stat label="BANKADA" value={tl(banked)} color={colors.white} />
      <Stat label="ŞÜPHE" value={`%${Math.round(suspicion)}`} color={suspicion > 0 ? colors.red : colors.lime} />
    </div>
  );
};
