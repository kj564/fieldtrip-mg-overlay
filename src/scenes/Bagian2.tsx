import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { C, fade, FONT, pop, ramp, rampTo } from '../lib';
import { Chicken, Person, Star } from '../shapes';
import { Chip, Counter, DrawPath } from '../ui';

export const Bagian2: React.FC = () => {
  const f = useCurrentFrame();

  // A (0-8.1s): overhead jalur pakan & air otomatis
  const bA = fade(f, 8, 8) * fade(f, 222, 22, 1, 0);
  // B (8.1-16.8s): nipple drinker macro
  const bB = fade(f, 243, 10) * fade(f, 482, 22, 1, 0);
  // C (16.8-27.6s): litter kering, amonia turun
  const bC = fade(f, 504, 10) * fade(f, 806, 22, 1, 0);
  // D (28.1-37.9s): populasi besar vs 2 petugas
  const bD = fade(f, 843, 10) * fade(f, 1118, 22, 1, 0);
  // E (37.9-50.4s): efisiensi naik + pemeriksaan berkala
  const bE = fade(f, 1140, 10);

  const dipA = f >= 286 && f < 306 ? Math.sin(Math.PI * ((f - 286) / 20)) : 0;
  const dipB = f >= 406 && f < 426 ? Math.sin(Math.PI * ((f - 406) / 20)) : 0;
  const arrowG = ramp(f, 1145, 70);

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      {/* A */}
      <div style={{ position: 'absolute', inset: 0, opacity: bA }}>
        <Chip label="Otomatis Penuh" at={15} x={400} y={170} />
        <svg width={820} height={380} viewBox="0 0 820 380" style={{ position: 'absolute', left: 130, top: 330 }}>
          <rect x="4" y="4" width="812" height="372" rx="20" fill="none" stroke={C.white} strokeWidth="5" opacity="0.9" />
        </svg>
        <DrawPath d="M170 470 H900" at={30} dur={80} color={C.orange} width={8} dash={900} w={1080} h={1200} />
        <DrawPath d="M170 590 H900" at={60} dur={80} color={C.cool} width={8} dash={900} w={1080} h={1200} />
        {[0, 1].map((i) => {
          if (f < 140) return null;
          const cyc = ((f - 140 - i * 40) % 60) / 60;
          return (
            <div key={i} style={{ position: 'absolute', left: 170 + cyc * 730, top: i === 0 ? 450 : 570 }}>
              <div style={{ width: 44, height: 26, borderRadius: 6, background: i === 0 ? C.orange : C.cool }} />
            </div>
          );
        })}
      </div>

      {/* B */}
      <div style={{ position: 'absolute', inset: 0, opacity: bB }}>
        <Chip label="Nipple Drinker" at={250} x={400} y={170} />
        <div style={{ position: 'absolute', left: 330, top: 330, width: 420, height: 26, borderRadius: 13, background: C.white, opacity: 0.95 }} />
        {[420, 540, 660].map((x) => (
          <div key={x} style={{ position: 'absolute', left: x, top: 356, width: 10, height: 34, background: C.white, borderRadius: 4, opacity: 0.95 }} />
        ))}
        {[290, 410].map((s) => {
          const t = ramp(f, s, 44, false);
          if (f < s || t >= 1) return null;
          return (
            <div key={s} style={{ position: 'absolute', left: 536, top: 394 + t * 190, opacity: 1 - t * 0.7 }}>
              <div style={{ width: 16, height: 22, borderRadius: '50% 50% 60% 60%', background: C.cool }} />
            </div>
          );
        })}
        <div style={{ position: 'absolute', left: 480, top: 470 + (dipA + dipB) * 26, opacity: fade(f, 260, 10) }}>
          <Chicken size={280} flip />
        </div>
      </div>

      {/* C */}
      <div style={{ position: 'absolute', inset: 0, opacity: bC }}>
        <Chip label="Litter Kering" at={700} x={420} y={200} />
        <div
          style={{
            position: 'absolute',
            left: 190,
            top: 520,
            width: 700,
            height: 44,
            borderRadius: 22,
            border: `4px solid ${C.white}`,
            opacity: fade(f, 510, 10),
          }}
        >
          <div style={{ position: 'absolute', inset: 0, borderRadius: 18, background: '#5A4632' }} />
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: `${ramp(f, 515, 250) * 100}%`,
              borderRadius: 18,
              background: '#C9A876',
            }}
          />
        </div>
        {[0, 1, 2].map((i) => {
          const s = 1 - ramp(f, 520 + i * 10, 260);
          if (s <= 0.02) return null;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 430,
                top: 400,
                transform: `translate(${(i - 1) * 46}px, ${i % 2 === 1 ? -34 : 0}px) scale(${s})`,
                opacity: 0.5 * s,
              }}
            >
              <div style={{ width: 110, height: 110, borderRadius: 999, background: '#8FA5AD' }} />
            </div>
          );
        })}
      </div>

      {/* D */}
      <div style={{ position: 'absolute', inset: 0, opacity: bD }}>
        <Counter to={20000} at={850} x={620} y={280} suffix=" ekor" size={92} label="per siklus" />
        {Array.from({ length: 60 }).map((_, i) => {
          const col = i % 10;
          const row = Math.floor(i / 10);
          const at = 845 + col * 3 + row * 7;
          if (f < at) return null;
          return (
            <div key={i} style={{ position: 'absolute', left: 110 + col * 46, top: 520 + row * 46, opacity: pop(f, at) }}>
              <div style={{ width: 26, height: 26, borderRadius: 999, background: C.white, opacity: 0.9 }} />
            </div>
          );
        })}
        {[0, 1].map((i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 640 + i * 150,
              top: 620,
              transform: `scale(${pop(f, 960 + i * 12)})`,
              opacity: fade(f, 960 + i * 12, 8),
            }}
          >
            <Person size={120} />
          </div>
        ))}
        <Counter to={2} at={985} x={950} y={600} size={110} />
      </div>

      {/* E */}
      <div style={{ position: 'absolute', inset: 0, opacity: bE }}>
        <div style={{ position: 'absolute', left: 430, top: 300, opacity: fade(f, 1145, 10) }}>
          <div style={{ transform: `scaleY(${arrowG})`, transformOrigin: 'bottom' }}>
            <svg width={220} height={340} viewBox="0 0 220 340">
              <polygon points="110,10 190,110 145,110 145,320 75,320 75,110 30,110" fill={C.green} />
            </svg>
          </div>
        </div>
        <Chip label="Efisiensi Naik" at={1240} x={400} y={700} />
        {[0, 1].map((i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 680 + i * 150,
              top: 560,
              opacity: f > 1250 ? 0.9 : 0,
              transform: `scale(${0.6 + 0.4 * Math.abs(Math.sin((f - 1250) / 18))})`,
            }}
          >
            <Star size={40} />
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
