import React from 'react';
import { C } from './lib';

type S = { size?: number; color?: string; style?: React.CSSProperties };

/** Siluet ayam broiler, menghadap kanan */
export const Chicken: React.FC<S & { flip?: boolean }> = ({ size = 120, color = C.white, style, flip }) => (
  <svg
    width={size}
    height={size * 0.8}
    viewBox="0 0 100 80"
    style={{ ...style, transform: flip ? 'scaleX(-1)' : (style?.transform as string) }}
  >
    <g fill={color}>
      <polygon points="24,42 4,30 18,54" />
      <ellipse cx="48" cy="44" rx="27" ry="19" />
      <circle cx="73" cy="27" r="11" />
      <polygon points="83,23 95,27 83,32" />
      <rect x="40" y="60" width="4.5" height="16" />
      <rect x="54" y="60" width="4.5" height="16" />
    </g>
    <path d="M66 17 l3 -9 3 9 3 -9 3 9" stroke={color} strokeWidth="3.5" fill="none" strokeLinejoin="round" />
    <circle cx="77" cy="25" r="2.6" fill={C.ink} />
  </svg>
);

/** Siluet sapi potong, menghadap kiri */
export const Cow: React.FC<S & { flip?: boolean }> = ({ size = 190, color = C.white, style, flip }) => (
  <svg
    width={size}
    height={size * 0.6}
    viewBox="0 0 160 96"
    style={{ ...style, transform: flip ? 'scaleX(-1)' : (style?.transform as string) }}
  >
    <g fill={color}>
      <rect x="34" y="30" width="86" height="42" rx="20" />
      <rect x="10" y="20" width="30" height="34" rx="11" />
      <rect x="6" y="44" width="26" height="14" rx="6" />
      <path d="M16 20 l-4 -14 10 5 2 9 Z" />
      <rect x="44" y="68" width="9" height="26" rx="4" />
      <rect x="62" y="68" width="9" height="26" rx="4" />
      <rect x="86" y="68" width="9" height="26" rx="4" />
      <rect x="102" y="68" width="9" height="26" rx="4" />
      <path d="M118 34 q16 4 12 26 l-5 -2 q3 -16 -9 -20 Z" />
    </g>
    <circle cx="24" cy="32" r="3" fill={C.ink} />
  </svg>
);

/** Exhaust fan dengan rotor berputar (spin = derajat) */
export const Fan: React.FC<S & { spin?: number }> = ({ size = 150, color = C.white, spin = 0, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
    <circle cx="50" cy="50" r="45" fill="none" stroke={color} strokeWidth="6" />
    <g fill={color} transform={`rotate(${spin} 50 50)`}>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse key={a} cx="50" cy="28" rx="9" ry="19" transform={`rotate(${a} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="8" />
    </g>
  </svg>
);

/** Kandang tampak depan; seal 0..1 = pintu/jendela menutup */
export const BarnFront: React.FC<{ w?: number; seal?: number; color?: string; style?: React.CSSProperties }> = ({
  w = 420,
  seal = 1,
  color = C.white,
  style,
}) => (
  <svg width={w} height={w * 0.66} viewBox="0 0 150 100" style={style}>
    <polygon points="10,38 75,8 140,38" fill={color} />
    <rect x="18" y="38" width="114" height="56" fill={color} />
    <rect x="32" y="48" width="26" height="18" fill={C.ink} />
    <rect x="92" y="48" width="26" height="18" fill={C.ink} />
    <rect x="32" y="48" width={26 * seal} height="18" fill={color} />
    <rect x={118 - 26 * seal} y="48" width={26 * seal} height="18" fill={color} />
    <rect x="63" y="56" width="24" height="38" fill={C.ink} />
    <rect x="63" y="56" width="24" height={38 * seal} fill={color} />
  </svg>
);

/** Kandang tampak samping (open house); wallL/wallR 0..1 = tirai dinding menutup; opsi fan & cooling pad */
export const BarnOpen: React.FC<{
  w?: number;
  wallL?: number;
  wallR?: number;
  fan?: boolean;
  pad?: boolean;
  color?: string;
  style?: React.CSSProperties;
}> = ({ w = 760, wallL = 0, wallR = 0, fan = false, pad = false, color = C.white, style }) => (
  <svg width={w} height={w * 0.42} viewBox="0 0 200 84" style={style}>
    <polygon points="6,26 100,4 194,26" fill={color} />
    <rect x="10" y="26" width="180" height="6" fill={color} />
    <rect x="10" y="74" width="180" height="6" fill={color} />
    <rect x="16" y="32" width="6" height="42" fill={color} opacity="0.85" />
    <rect x="97" y="32" width="6" height="42" fill={color} opacity="0.85" />
    <rect x="178" y="32" width="6" height="42" fill={color} opacity="0.85" />
    <rect x="16" y="32" width="80" height={42 * wallL} fill={C.greenSoft} />
    <rect x="100" y="32" width="80" height={42 * wallR} fill={C.greenSoft} />
    {fan ? <circle cx="181" cy="52" r="11" fill="none" stroke={color} strokeWidth="3" /> : null}
    {pad ? <rect x="16" y="42" width="9" height="28" fill={C.cool} opacity="0.9" /> : null}
  </svg>
);

/** Gauge setengah lingkaran; value -1..1 (negatif = zona merah kiri) */
export const Gauge: React.FC<{ value: number; size?: number; color?: string; style?: React.CSSProperties }> = ({
  value,
  size = 240,
  color = C.white,
  style,
}) => {
  const th = ((90 - value * 60) * Math.PI) / 180;
  const nx = 50 + 32 * Math.cos(th);
  const ny = 56 - 32 * Math.sin(th);
  return (
    <svg width={size} height={size * 0.64} viewBox="0 0 100 64" style={style}>
      <path d="M12 56 A38 38 0 0 1 88 56" fill="none" stroke={C.inkSoft} strokeWidth="9" strokeLinecap="round" />
      <path
        d="M20.9 31.6 A38 38 0 0 1 79.1 31.6"
        fill="none"
        stroke={C.green}
        strokeWidth="9"
        strokeLinecap="round"
        opacity="0.9"
      />
      <line x1="50" y1="56" x2={nx} y2={ny} stroke={color} strokeWidth="6" strokeLinecap="round" />
      <circle cx="50" cy="56" r="6" fill={color} />
    </svg>
  );
};

/** Truk panen */
export const Truck: React.FC<S> = ({ size = 220, color = C.white, style }) => (
  <svg width={size} height={size * 0.5} viewBox="0 0 200 100" style={style}>
    <g fill={color}>
      <rect x="6" y="18" width="120" height="52" rx="8" />
      <path d="M130 34 h34 l18 22 v14 h-52 Z" />
      <circle cx="44" cy="80" r="14" />
      <circle cx="150" cy="80" r="14" />
    </g>
    <circle cx="44" cy="80" r="6" fill={C.ink} />
    <circle cx="150" cy="80" r="6" fill={C.ink} />
    <rect x="140" y="40" width="16" height="12" rx="3" fill={C.ink} opacity="0.55" />
  </svg>
);

/** Lampu bulat dengan glow 0..1 */
export const Bulb: React.FC<S & { glow?: number }> = ({ size = 110, color = C.padi, glow = 0, style }) => (
  <svg width={size} height={size * 1.25} viewBox="0 0 100 125" style={style}>
    {glow > 0 ? <circle cx="50" cy="45" r="46" fill={C.padi} opacity={glow * 0.35} /> : null}
    <path
      d="M50 12 a32 32 0 0 1 32 32 c0 14 -9 22 -14 30 c-3 5 -4 9 -4 13 h-28 c0 -4 -1 -8 -4 -13 c-5 -8 -14 -16 -14 -30 a32 32 0 0 1 32 -32 Z"
      fill={color}
    />
    <rect x="38" y="92" width="24" height="9" rx="4" fill={C.inkSoft} />
    <rect x="40" y="103" width="20" height="8" rx="4" fill={C.inkSoft} />
  </svg>
);

/** Bulan sabit */
export const Moon: React.FC<S> = ({ size = 110, color = C.padi, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
    <path d="M64 8 A40 40 0 1 0 64 92 A32 32 0 1 1 64 8 Z" fill={color} />
  </svg>
);

/** Bintang 5 */
export const Star: React.FC<S> = ({ size = 44, color = C.padi, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
    <polygon points="50,5 62,38 97,38 69,59 79,93 50,72 21,93 31,59 3,38 38,38" fill={color} />
  </svg>
);

/** Pin lokasi */
export const Pin: React.FC<S> = ({ size = 70, color = C.red, style }) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 100 120" style={style}>
    <path d="M50 6 C28 6 14 22 14 40 C14 66 50 112 50 112 C50 112 86 66 86 40 C86 22 72 6 50 6 Z" fill={color} />
    <circle cx="50" cy="38" r="14" fill={C.white} />
  </svg>
);

/** Gear (rotor) */
export const Gear: React.FC<S & { spin?: number }> = ({ size = 110, color = C.white, spin = 0, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
    <g transform={`rotate(${spin} 50 50)`} fill={color}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <rect key={a} x="44" y="2" width="12" height="18" rx="3" transform={`rotate(${a} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="32" />
      <circle cx="50" cy="50" r="12" fill={C.ink} />
    </g>
  </svg>
);

/** Karung pakan */
export const Sack: React.FC<S> = ({ size = 130, color = C.white, style }) => (
  <svg width={size} height={size * 1.05} viewBox="0 0 100 105" style={style}>
    <path d="M36 22 h28 l6 -10 h-40 Z" fill={C.inkSoft} />
    <path
      d="M34 22 C18 34 12 62 16 88 C18 98 30 100 50 100 C70 100 82 98 84 88 C88 62 82 34 66 22 Z"
      fill={color}
    />
  </svg>
);

/** Pabrik / perusahaan inti */
export const Factory: React.FC<S> = ({ size = 150, color = C.white, style }) => (
  <svg width={size} height={size * 0.8} viewBox="0 0 150 120" style={style}>
    <g fill={color}>
      <path d="M10 108 V52 L44 72 V52 L78 72 V52 L112 72 V30 h28 v78 Z" />
      <rect x="120" y="12" width="10" height="20" />
    </g>
    <rect x="24" y="84" width="14" height="14" fill={C.ink} opacity="0.6" />
    <rect x="52" y="84" width="14" height="14" fill={C.ink} opacity="0.6" />
    <rect x="80" y="84" width="14" height="14" fill={C.ink} opacity="0.6" />
  </svg>
);

/** Ikon petugas */
export const Person: React.FC<S> = ({ size = 90, color = C.white, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
    <circle cx="50" cy="30" r="18" fill={color} />
    <path d="M20 92 C20 64 34 54 50 54 C66 54 80 64 80 92 Z" fill={color} />
  </svg>
);
