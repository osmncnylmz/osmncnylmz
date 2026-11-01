import {AbsoluteFill, useCurrentFrame} from 'remotion';

type Props = {
  readonly from: string;
  readonly to: string;
};

// Kodla üretilen, yavaşça süzülen iki renkli ışık lekesi + ince ızgara arka planı.
export const Glow = ({from, to}: Props) => {
  const frame = useCurrentFrame();
  const t = frame / 30;

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          width: 900,
          height: 900,
          borderRadius: '50%',
          background: from,
          filter: 'blur(160px)',
          opacity: 0.55,
          left: -250 + Math.sin(t * 0.9) * 120,
          top: 120 + Math.cos(t * 0.7) * 140,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: to,
          filter: 'blur(160px)',
          opacity: 0.45,
          right: -260 + Math.cos(t * 0.8) * 120,
          bottom: 80 + Math.sin(t * 0.6) * 160,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.05) 2px, transparent 2px)',
          backgroundSize: '90px 90px',
          backgroundPosition: `0px ${(frame * 1.5) % 90}px`,
        }}
      />
    </AbsoluteFill>
  );
};
