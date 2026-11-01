import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors, fonts} from '../theme';

type Props = {
  readonly code: string;
  /** Yazmaya başlama anı (saniye). */
  readonly delay: number;
};

// Kod kartı: içerik daktilo efektiyle yazılır, imleç yanıp söner.
export const CodeCard = ({code, delay}: Props) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const start = delay * fps;
  const chars = Math.floor(
    interpolate(frame, [start, start + 0.9 * fps], [0, code.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );
  const cursorOn = Math.floor(frame / 8) % 2 === 0;

  return (
    <div
      style={{
        background: 'rgba(5,8,18,0.85)',
        border: '3px solid rgba(255,255,255,0.12)',
        borderRadius: 36,
        padding: '44px 48px',
        boxShadow: '0 40px 80px rgba(0,0,0,0.45)',
        opacity: interpolate(frame, [start - 6, start], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
        scale: interpolate(frame, [start - 6, start + 8], [0.9, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      <div style={{display: 'flex', gap: 16, marginBottom: 28}}>
        {[colors.red, '#FFC542', colors.lime].map((c) => (
          <div key={c} style={{width: 22, height: 22, borderRadius: 11, background: c}} />
        ))}
      </div>
      <div
        style={{
          fontFamily: fonts.mono,
          fontWeight: 700,
          fontSize: 52,
          lineHeight: 1.35,
          color: colors.cyan,
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
          minHeight: 140,
        }}
      >
        {code.slice(0, chars)}
        <span style={{color: colors.lime, opacity: cursorOn ? 1 : 0}}>▍</span>
      </div>
    </div>
  );
};
