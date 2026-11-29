import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { C, fade, FONT, pop, ramp, rampTo } from '../lib';
import { BarnOpen, Cow, Gear, Star } from '../shapes';
import { Chip, PulseArrow } from '../ui';

export const Bagian4: React.FC = () => {
  const f = useCurrentFrame();

  // A (0-9s): chip lokasi, footage yang pan
  const bA = fade(f, 15, 10) * fade(f, 240, 24, 1, 0);
  // B (9-22.2s): kandang terbuka, udara melewati
  const bB = fade(f, 270, 12) * fade(f, 640, 28, 1, 0);
  // C (23-34.8s): ransum presisi + teaching industry
  const bC = fade(f, 690, 12) * fade(f, 1018, 28, 1, 0);
  // D (34.8-43.2s): sapi unggul + recording
  const bD = fade(f, 1044, 12);

  const CIRC = 2 * Math.PI * 110;
  const g = ramp(f, 700, 150) * 0.6;
  const o = ramp(f, 855, 130) * 0.4;

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      {/* A */}
      <div style={{ position: 'absolute', inset: 0, opacity: bA }}>
        <Chip label="Lab Lapang Blok B" at={25} x={350} y={160} />
      </div>

      {/* B */}
      <div style={{ position: 'absolute', inset: 0, opacity: bB }}>
        <div style={{ position: 'absolute', left: 150, top: 400 }}>
          <BarnOpen w={780} />
        </div>
        <div style={{ position: 'absolute', inset: 0 }}>
          {[0, 1, 2].map((i) => (
            <PulseArrow key={i} x={110} y={460 + i * 60} dir={1} at={300 + i * 24} speed={34} len={64} />
          ))}
        </div>
        <Chip label="Sirkulasi Lancar" at={330} x={380} y={180} />
      </div>

      {/* C */}
      <div style={{ position: 'absolute', inset: 0, opacity: bC }}>
        <svg width={420} height={420} viewBox="0 0 260 260" style={{ position: 'absolute', left: 180, top: 400, transform: 'rotate(-90deg)' }}>
          <circle cx="130" cy="130" r="110" fill="none" stroke={C.inkSoft} strokeWidth="34" />
          <circle cx="130" cy="130" r="110" fill="none" stroke={C.green} strokeWidth="34" strokeDasharray={`${g * CIRC} ${CIRC}`} />
          <circle cx="130" cy="130" r="110" fill="none" stroke={C.orange} strokeWidth="34" strokeDasharray={`${o * CIRC} ${CIRC}`} strokeDashoffset={-g * CIRC} />
        </svg>
        <Chip label="Hijauan" at={760} x={120} y={860} color={C.green} />
        <Chip label="Konsentrat" at={900} x={330} y={860} color={C.orange} />
        <div style={{ position: 'absolute', left: 680, top: 480, opacity: fade(f, 950, 12) }}>
          <Gear size={150} spin={f * 2} />
        </div>
        <div style={{ position: 'absolute', left: 790, top: 600, opacity: fade(f, 975, 12) }}>
          <Gear size={100} spin={-f * 3} />
        </div>
        <Chip label="Teaching Industry" at={960} x={660} y={760} size={26} />
      </div>

      {/* D */}
      <div style={{ position: 'absolute', inset: 0, opacity: bD }}>
        <div style={{ position: 'absolute', left: 200, top: 520, transform: `scale(${pop(f, 1050)})` }}>
          <Cow size={330} />
        </div>
        {[0, 1, 2].map((i) => {
          const w = ramp(f, 1060 + i * 22, 26) * 320;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 620,
                top: 540 + i * 54,
                opacity: fade(f, 1060 + i * 22, 10) * 0.85,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <div style={{ width: 22, height: 22, borderRadius: 999, background: C.green }} />
              <div style={{ width: Math.max(2, w), height: 16, borderRadius: 8, background: C.white }} />
            </div>
          );
        })}
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 640 + i * 70,
              top: 430,
              transform: `scale(${pop(f, 1160 + i * 30)})`,
              opacity: fade(f, 1160 + i * 30, 8),
            }}
          >
            <Star size={54} />
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
