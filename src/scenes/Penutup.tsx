import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { C, fade, FONT, pop, rampTo } from '../lib';
import { BarnFront, Gauge, Gear } from '../shapes';

const Check: React.FC<{ at: number; x: number }> = ({ at, x }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ position: 'absolute', left: x, top: 700, transform: `scale(${pop(f, at)})`, opacity: fade(f, at, 8) }}>
      <svg width={70} height={70} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="46" fill={C.green} />
        <path
          d="M28 52 L45 68 L74 34"
          stroke={C.white}
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export const Penutup: React.FC = () => {
  const f = useCurrentFrame();

  const glowO = fade(f, 0, 40) * fade(f, 420, 40, 1, 0);
  const iconsO = fade(f, 370, 30, 1, 0);
  const endO = fade(f, 385, 16) * fade(f, 468, 16, 1, 0);

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: glowO,
          background: 'radial-gradient(circle at 50% 45%, rgba(46,125,50,0.35), rgba(46,125,50,0) 65%)',
        }}
      />

      {/* 3 ikon fly-in & dock: teknologi + otomatisasi + presisi */}
      <div style={{ position: 'absolute', inset: 0, opacity: iconsO }}>
        <div
          style={{
            position: 'absolute',
            left: 250,
            top: 470,
            transform: `translateX(${rampTo(f, 10, 30, -520, 0)}px)`,
            opacity: fade(f, 10, 12),
          }}
        >
          <BarnFront w={200} seal={1} />
        </div>
        <div
          style={{
            position: 'absolute',
            left: 480,
            top: 460,
            transform: `translateY(${rampTo(f, 24, 30, -600, 0)}px)`,
            opacity: fade(f, 24, 12),
          }}
        >
          <Gear size={130} spin={f * 2} />
        </div>
        <div
          style={{
            position: 'absolute',
            left: 710,
            top: 480,
            transform: `translateX(${rampTo(f, 38, 30, 560, 0)}px)`,
            opacity: fade(f, 38, 12),
          }}
        >
          <Gauge value={0.1} size={230} />
        </div>
        <Check at={150} x={320} />
        <Check at={170} x={510} />
        <Check at={190} x={790} />
      </div>

      {/* end card */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 480, textAlign: 'center', opacity: endO }}>
        <div style={{ fontSize: 76, fontWeight: 900, color: C.white }}>Terima Kasih</div>
        <div style={{ fontSize: 30, fontWeight: 700, color: C.padi, marginTop: 16 }}>Muhammad Ilhami — A0401261031</div>
      </div>
    </AbsoluteFill>
  );
};
