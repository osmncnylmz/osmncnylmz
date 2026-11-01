import {Easing} from 'remotion';

// Sık kullanılan interpolate seçenekleri.
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const out = {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)};
export const pop = {...clamp, easing: Easing.bezier(0.34, 1.56, 0.64, 1)};

export const tl = (n: number) => `${Math.round(n).toLocaleString('tr-TR')} ₺`;
