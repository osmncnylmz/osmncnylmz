import type React from 'react';

// Tüm çizimler 1080x1920 koordinatlarında bir SVG sahnesine yerleşir.
// zoom: hafif kamera yaklaşması (1 = yok), merkez etrafında.
export const Stage = ({children, zoom = 1, cx = 540, cy = 960}: {readonly children: React.ReactNode; readonly zoom?: number; readonly cx?: number; readonly cy?: number}) => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
    <g transform={`translate(${cx} ${cy}) scale(${zoom}) translate(${-cx} ${-cy})`}>{children}</g>
  </svg>
);

// Metnin okunması için üstte/altta koyulaşan degrade.
export const Shade = ({top = true, bottom = true}: {readonly top?: boolean; readonly bottom?: boolean}) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      background: `linear-gradient(180deg, ${top ? 'rgba(11,16,32,0.75)' : 'transparent'} 0%, transparent 35%, transparent 65%, ${bottom ? 'rgba(11,16,32,0.7)' : 'transparent'} 100%)`,
    }}
  />
);
