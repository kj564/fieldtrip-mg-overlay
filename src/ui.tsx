import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C, fade, FONT, pop, ramp, rampTo } from './lib';

/** Label kecil 1-3 kata, pop in saat `at` */
export const Chip: React.FC<{
  label: string;
  at: number;
  x: number;
  y: number;
  color?: string;
  fg?: string;
  size?: number;
  goneAt?: number;
}> = ({ label, at, x, y, color = C.card, fg = C.white, size = 30, goneAt }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `scale(${pop(f, at)})`,
        transformOrigin: 'left center',
        background: color,
        color: fg,
        padding: '12px 26px',
        borderRadius: 999,
        fontSize: size,
        fontWeight: 800,
        fontFamily: FONT,
        whiteSpace: 'nowrap',
        border: '2px solid rgba(255,255,255,0.22)',
        opacity: fade(f, at, 10) * (goneAt !== undefined ? fade(f, goneAt, 12, 1, 0) : 1),
      }}
    >
      {label}
    </div>
  );
};

/** Panah kecil yang bergerak loop (aliran udara dsb) */
export const PulseArrow: React.FC<{
  x: number;
  y: number;
  dir?: 1 | -1;
  color?: string;
  at: number;
  len?: number;
  speed?: number;
}> = ({ x, y, dir = 1, color = C.white, at, len = 46, speed = 26 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const t = ((f - at) % speed) / speed;
  const o = Math.min(fade(f, at, 8), 0.9) * (t < 0.85 ? 1 : 0);
  const dx = dir * (t * 30);
  return (
    <div style={{ position: 'absolute', left: x + dx, top: y, opacity: o }}>
      <svg width={len} height={(20 * len) / 46} viewBox="0 0 46 20">
        <path
          d="M2 10 H34 M28 3 L38 10 L28 17"
          stroke={color}
          strokeWidth={5}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

/** Garis/path SVG yang tergambar progresif (draw-on) */
export const DrawPath: React.FC<{
  d: string;
  at: number;
  dur: number;
  color?: string;
  width?: number;
  dash?: number;
  w: number;
  h: number;
  x?: number;
  y?: number;
  opacity?: number;
}> = ({ d, at, dur, color = C.line, width = 6, dash = 1600, w, h, x = 0, y = 0, opacity = 1 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = ramp(f, at, dur, false);
  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      style={{ position: 'absolute', left: x, top: y, opacity }}
    >
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dash}
        strokeDashoffset={dash * (1 - p)}
      />
    </svg>
  );
};

/** Angka yang berjalan (counter roll) */
export const Counter: React.FC<{
  to: number;
  at: number;
  dur?: number;
  x: number;
  y: number;
  size?: number;
  color?: string;
  suffix?: string;
  label?: string;
}> = ({ to, at, dur = 55, x, y, size = 84, color = C.white, suffix = '', label }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const v = Math.round(to * ramp(f, at, dur));
  return (
    <div style={{ position: 'absolute', left: x, top: y, fontFamily: FONT, color, textAlign: 'left' }}>
      <div style={{ fontSize: size, fontWeight: 900, lineHeight: 1 }}>
        {v.toLocaleString('id-ID')}
        {suffix}
      </div>
      {label ? (
        <div style={{ fontSize: size * 0.32, fontWeight: 700, opacity: 0.85, marginTop: 6 }}>{label}</div>
      ) : null}
    </div>
  );
};

/** Wrapper util: anak muncul dengan slide + fade saat `at` */
export const Appear: React.FC<{
  at: number;
  d?: number;
  x?: number;
  y?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ at, d = 16, x = 0, y = 60, children, style }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div
      style={{
        position: 'absolute',
        opacity: fade(f, at, d),
        transform: `translate(${rampTo(f, at, d, x, 0)}px, ${rampTo(f, at, d, y, 0)}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
