import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { C, fade, FONT, pop, ramp, rampTo } from '../lib';
import { BarnFront, BarnOpen, Chicken, Fan, Gauge } from '../shapes';
import { Chip, PulseArrow } from '../ui';

export const Bagian1: React.FC = () => {
  const f = useCurrentFrame();

  // A (4.5-8.5s): chip + kandang depan, jendela/pintu menutup
  const bA = fade(f, 130, 10) * fade(f, 238, 18, 1, 0);
  const seal = ramp(f, 155, 70);

  // B (8.5-17.2s): transformasi side-view, dinding menutup, angin/hujan ditolak
  const bB = fade(f, 255, 12) * fade(f, 498, 28, 1, 0);
  const wallL = ramp(f, 262, 60);
  const wallR = ramp(f, 278, 60);

  // C (17.5-27.5s): interior, exhaust fan + cooling pad
  const bC = fade(f, 525, 12) * fade(f, 808, 22, 1, 0);
  const water = ramp(f, 545, 130);

  // D (27.5-31.8s): gauge settle ke zona hijau
  const bD = fade(f, 828, 10) * fade(f, 932, 24, 1, 0);
  const needle = rampTo(f, 832, 110, -0.95, 0.12);

  // E (32-44.5s): zona nyaman + pertumbuhan
  const bE = fade(f, 960, 12);
  const heatX = rampTo(f, 985, 130, 40, -260);
  const heatO = fade(f, 985, 20) * fade(f, 1060, 60, 1, 0);
  const bar1 = ramp(f, 1000, 25);
  const bar2 = ramp(f, 1130, 25);

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      {/* A */}
      <div style={{ position: 'absolute', inset: 0, opacity: bA }}>
        <Chip label="Closed House" at={140} x={400} y={150} />
        <div
          style={{
            position: 'absolute',
            left: 330,
            top: 260,
            transform: `scale(${pop(f, 150)})`,
            transformOrigin: 'center',
          }}
        >
          <BarnFront w={420} seal={seal} />
        </div>
      </div>

      {/* B */}
      <div style={{ position: 'absolute', inset: 0, opacity: bB }}>
        <div style={{ position: 'absolute', left: 160, top: 430 }}>
          <BarnOpen w={760} wallL={wallL} wallR={wallR} />
        </div>
        {/* angin dari luar ditolak keluar */}
        {[0, 1, 2].map((i) => {
          const s0 = 296 + i * 34;
          if (f < s0 || f > s0 + 44) return null;
          const t = (f - s0) / 44;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 930 + t * 90,
                top: 470 + i * 40,
                opacity: Math.sin(Math.PI * t) * 0.9,
              }}
            >
              <svg width={44} height={18} viewBox="0 0 44 18">
                <path
                  d="M2 9 H32 M26 3 L36 9 L26 15"
                  stroke={C.white}
                  strokeWidth={4}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          );
        })}
        {/* tetes hujan mengalir di atas atap */}
        {[0, 1, 2].map((i) => {
          if (f < 290 + i * 30) return null;
          const cyc = ((f - 290 - i * 30) % 90) / 90;
          return (
            <div
              key={i}
              style={{ position: 'absolute', left: 250 + i * 120, top: 380 + cyc * 150, opacity: cyc < 0.88 ? 0.8 : 0 }}
            >
              <div style={{ width: 8, height: 20, borderRadius: 4, background: C.cool, transform: 'rotate(20deg)' }} />
            </div>
          );
        })}
      </div>

      {/* C */}
      <div style={{ position: 'absolute', inset: 0, opacity: bC }}>
        <div style={{ position: 'absolute', left: 850, top: 430 }}>
          <Fan size={170} spin={f * 7} />
        </div>
        <PulseArrow x={560} y={470} dir={1} at={545} />
        <PulseArrow x={560} y={540} dir={1} at={565} />
        <PulseArrow x={560} y={610} dir={1} at={585} />
        <div
          style={{
            position: 'absolute',
            left: 130,
            top: 420,
            width: 120,
            height: 220,
            borderRadius: 10,
            border: `4px solid ${C.cool}`,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              bottom: 0,
              width: '100%',
              height: `${water * 100}%`,
              background: C.cool,
              opacity: 0.85,
            }}
          />
        </div>
        <PulseArrow x={270} y={500} dir={1} color={C.cool} at={575} />
        <PulseArrow x={270} y={580} dir={1} color={C.cool} at={605} />
        <Chip label="Fan + Cooling Pad" at={535} x={330} y={220} />
      </div>

      {/* D */}
      <div style={{ position: 'absolute', inset: 0, opacity: bD }}>
        <div style={{ position: 'absolute', left: 420, top: 380, transform: `scale(${pop(f, 830)})` }}>
          <Gauge value={needle} size={260} />
        </div>
        <Chip label="Iklim Mikro Stabil" at={836} x={390} y={640} />
      </div>

      {/* E */}
      <div style={{ position: 'absolute', inset: 0, opacity: bE }}>
        <div
          style={{
            position: 'absolute',
            left: 220,
            top: 470,
            width: 640,
            height: 240,
            borderRadius: 24,
            background: C.greenSoft,
            border: `3px solid ${C.green}`,
          }}
        />
        <div style={{ position: 'absolute', left: 460, top: 520, transform: `scale(${pop(f, 975)})` }}>
          <Chicken size={200} />
        </div>
        <Chip label="Zona Nyaman" at={980} x={300} y={740} />
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ position: 'absolute', left: 120 + heatX, top: 500 + i * 50, opacity: heatO }}>
            <svg width={80} height={30} viewBox="0 0 80 30">
              <path
                d="M2 15 Q12 2 22 15 T42 15 T62 15 T78 15"
                stroke={C.red}
                strokeWidth={5}
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </div>
        ))}
        <div
          style={{
            position: 'absolute',
            left: 280,
            top: 880,
            width: 520,
            height: 34,
            borderRadius: 999,
            border: `3px solid ${C.white}`,
            opacity: fade(f, 995, 10),
          }}
        >
          <div
            style={{ height: '100%', width: `${18 + bar1 * 26 + bar2 * 26}%`, background: C.green, borderRadius: 999 }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
