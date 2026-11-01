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

type HudProps = {
  /** Bankaya yatırılan tutarın [başlangıç, bitiş] saniyesi ve toplamı. Yoksa 0 kalır. */
  readonly deposit?: readonly [number, number, number];
  /** Şüphe sıçramaları: [saniye, yeni değer] listesi. */
  readonly suspicion?: ReadonlyArray<readonly [number, number]>;
  /** Göstergenin kaybolduğu saniye. */
  readonly hideAt?: number;
};

export const Hud = ({deposit, suspicion: jumps = [], hideAt = 27.8}: HudProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = (sec: number) => sec * fps;

  const banked = deposit ? interpolate(frame, [s(deposit[0]), s(deposit[1])], [0, deposit[2]], clamp) : 0;
  const cash = 10_000_000 - banked;
  let suspicion = 0;
  for (const [at, value] of jumps) {
    suspicion = interpolate(frame, [s(at), s(at + 0.7)], [suspicion, value], clamp);
  }

  return (
    <div
      style={{
        position: 'absolute',
        top: 108,
        left: 60,
        right: 60,
        display: 'flex',
        gap: 14,
        opacity: interpolate(frame, [s(0.3), s(0.6), s(hideAt), s(hideAt + 0.3)], [0, 1, 1, 0], clamp),
      }}
    >
      <Stat label="NAKİT" value={tl(cash)} color={colors.white} />
      <Stat label="BANKADA" value={tl(banked)} color={colors.white} />
      <Stat label="ŞÜPHE" value={`%${Math.round(suspicion)}`} color={suspicion > 0 ? colors.red : colors.lime} />
    </div>
  );
};
