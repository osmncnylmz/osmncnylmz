import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors, fonts} from '../theme';
import {clamp} from './anim';

type Props = {
  readonly text: string;
  /** Altyazının başladığı ve son kelimenin göründüğü an (saniye, sahne içi). */
  readonly from?: number;
  readonly to?: number;
  readonly top?: number;
  readonly size?: number;
};

// Reels tarzı altyazı: kelimeler sırayla belirir, son beliren kelime vurgulanır.
// Kalın kontur sayesinde çizimin üstünde de okunur.
export const Caption = ({text, from = 0.1, to = 1.6, top = 1400, size = 76}: Props) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = text.split(' ');
  const shown = interpolate(frame, [from * fps, to * fps], [0, words.length], clamp);

  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: 70,
        right: 70,
        textAlign: 'center',
        fontFamily: fonts.display,
        fontWeight: 900,
        fontSize: size,
        lineHeight: 1.12,
        letterSpacing: '-0.01em',
        WebkitTextStroke: '14px #15151C',
        paintOrder: 'stroke fill',
      }}
    >
      {words.map((w, i) => {
        const visible = i < shown;
        const current = i === Math.ceil(shown) - 1;
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              marginRight: '0.24em',
              color: current ? colors.lime : colors.white,
              opacity: visible ? 1 : 0,
              scale: current ? interpolate(shown - i, [0, 1], [1.25, 1], clamp) : 1,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};
