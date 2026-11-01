import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../theme';

// Videonun üstünde ilerleyen ince çubuk: izleyiciye "kısa, sonuna kadar izle" sinyali verir.
export const ProgressBar = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  return (
    <div
      style={{
        position: 'absolute',
        top: 70,
        left: 80,
        right: 80,
        height: 10,
        borderRadius: 10,
        background: 'rgba(255,255,255,0.15)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          height: '100%',
          borderRadius: 10,
          background: colors.lime,
          width: `${interpolate(frame, [0, durationInFrames - 1], [0, 100], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })}%`,
        }}
      />
    </div>
  );
};
