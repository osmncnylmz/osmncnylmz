import type React from 'react';
import {Easing, interpolate, Interactive, useCurrentFrame, useVideoConfig} from 'remotion';

type Props = {
  readonly children: string;
  /** Kelimelerin belirmeye başladığı an (saniye). */
  readonly delay?: number;
  readonly style?: React.CSSProperties;
};

// Kelime kelime aşağıdan yukarı "pop" eden büyük başlık.
const HeadlineInner = ({children, delay = 0, style}: Props) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = children.split(' ');

  return (
    <h1 style={{margin: 0, lineHeight: 1.05, letterSpacing: '-0.03em', ...style}}>
      {words.map((word, i) => {
        const start = delay * fps + i * 3;
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              marginRight: '0.25em',
              opacity: interpolate(frame, [start, start + 6], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              translate: interpolate(frame, [start, start + 12], ['0px 60px', '0px 0px'], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              }),
            }}
          >
            {word}
          </span>
        );
      })}
    </h1>
  );
};

export const Headline = Interactive.create({
  Component: HeadlineInner,
  layout: 'none',
  schema: {
    ...Interactive.textSchema,
    ...Interactive.childrenSchema,
    delay: {type: 'number', default: 0, min: 0, step: 0.05, description: 'Gecikme (sn)', hiddenFromList: false},
  },
});
