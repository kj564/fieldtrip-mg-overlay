import { Easing, interpolate, random } from 'remotion';

export const C = {
  ink: '#1E2A32',
  inkSoft: '#3A4A55',
  green: '#2E7D32',
  greenSoft: 'rgba(46,125,50,0.30)',
  padi: '#E9B949',
  orange: '#E87722',
  red: '#C62828',
  cool: '#3AA7C1',
  white: '#FFFFFF',
  card: 'rgba(18,26,32,0.84)',
  line: 'rgba(255,255,255,0.55)',
};

export const FONT = "'Inter','Segoe UI',system-ui,-apple-system,sans-serif";

export const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** eased progress 0..1 dari frame s selama d frame */
export const ramp = (f: number, s: number, d: number, eased = true): number =>
  interpolate(f, [s, s + d], [0, 1], {
    ...CLAMP,
    easing: eased ? Easing.out(Easing.cubic) : Easing.linear,
  });

/** ramp dengan rentang nilai bebas a..b */
export const rampTo = (f: number, s: number, d: number, a: number, b: number, eased = true): number =>
  interpolate(f, [s, s + d], [a, b], {
    ...CLAMP,
    easing: eased ? Easing.out(Easing.cubic) : Easing.linear,
  });

/** fade in/out: fade(f,s,d) naik 0->1, fade(f,s,d,1,0) turun 1->0 */
export const fade = (f: number, s: number, d: number, a = 0, b = 1): number =>
  interpolate(f, [s, s + d], [a, b], CLAMP);

/** scale pop dengan overshoot kecil, 0 sebelum mulai */
export const pop = (f: number, s: number, d = 14): number => {
  if (f < s) return 0;
  const p = Math.min(1, (f - s) / d);
  return 0.4 + 0.6 * Easing.out(Easing.cubic)(p) + 0.14 * Math.sin(Math.PI * p);
};

/** osilasi halus (parallax, jitter) */
export const sway = (f: number, amp = 6, period = 40): number =>
  Math.sin((f / period) * Math.PI * 2) * amp;

/** random deterministik (stabil antar render) */
export const rnd = (seed: number): number => random(`mg-${seed}`);
