export const FPS = 30;
export const C = {
  cream: '#E6DDCB', beige: '#DDCFB7', ink: '#2B1D14', red: '#C8451E', card: '#F6EFE8',
  night: '#1C1917', navy: '#22284A', maroon: '#3B1B22', teal: '#2C483B', outline: '#2A1A12',
  paper: '#F6EBD9', tan: '#B9A07C',
};
export const T = (s: number) => Math.round(s * FPS);
export const bn = (n: number | string) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);
export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const SPRING = { damping: 14, stiffness: 150, mass: 0.8 };

// ---- v2 "warm-realistic flat" palette, sampled from the reference video ----
export const C2 = {
  panel: '#1F3A2F', panel2: '#2E463E', capBg: '#151C17', gold: '#E9C46A', coral: '#F07A6E',
  wood: '#4A2A1C', woodLight: '#6B3A24', night: '#2B2450', nightDeep: '#14102B', cloth: '#FBF1DF',
  skinShade: 0.34, // opacity of the cel-shade overlay on faces
};
