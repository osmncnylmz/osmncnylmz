import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors, fonts} from '../theme';
import {clamp, out} from './anim';

type Props = {
  readonly day: string;
  /** [başlangıç saniyesi, saat etiketi]; etiket boşsa çip gizlenir. Sıralı olmalı. */
  readonly schedule: ReadonlyArray<readonly [number, string]>;
};

// Hikâyenin gün içindeki zamanını gösteren çip: "GÜN 1 · 08:00". Saat değişince kısa bir "tık" animasyonu yapar.
export const DayClock = ({day, schedule}: Props) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  let label = '';
  let since = 0;
  for (const [at, l] of schedule) {
    if (t >= at) {
      label = l;
      since = (t - at) * fps;
    }
  }
  if (!label) {
    return null;
  }
  return (
    <div style={{position: 'absolute', top: 236, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          fontFamily: fonts.mono,
          fontWeight: 700,
          fontSize: 40,
          color: colors.ink,
          background: colors.white,
          border: '6px solid #15151C',
          borderRadius: 999,
          padding: '10px 30px',
          scale: interpolate(since, [0, 8], [1.25, 1], out),
          opacity: interpolate(since, [0, 4], [0.4, 1], clamp),
        }}
      >
        <span style={{color: colors.red}}>●</span>
        <span>
          {day} · {label}
        </span>
      </div>
    </div>
  );
};
