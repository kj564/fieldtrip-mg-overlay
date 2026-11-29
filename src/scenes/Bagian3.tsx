import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { C, fade, FONT, pop, ramp, rampTo, rnd, sway } from '../lib';
import { Bulb, Chicken, Factory, Moon, Person, Sack, Truck } from '../shapes';
import { Chip, DrawPath } from '../ui';

export const Bagian3: React.FC = () => {
  const f = useCurrentFrame();

  // transisi malam (memudar sebelum scene bisnis)
  const tintO = fade(f, 0, 25) * fade(f, 1380, 44, 1, 0);

  // beat 1 (6.2-15.4s): lighting malam, ayam aktif
  const b1 = fade(f, 186, 12) * fade(f, 452, 20, 1, 0);
  const pulse = [200, 260, 320, 380, 440].reduce((acc, s) => {
    if (f < s || f > s + 24) return acc;
    const t = (f - s) / 24;
    return Math.max(acc, Math.sin(Math.PI * t));
  }, 0);

  // ayam hop 2x ke arah feeder
  let chx = 280;
  let chy = 660;
  if (f >= 240 && f <= 300) {
    const t = (f - 240) / 60;
    chx = 280 + 140 * t;
    chy = 660 - Math.sin(Math.PI * t) * 90;
  } else if (f > 300 && f <= 360) {
    chx = 420;
  } else if (f > 360 && f <= 420) {
    const t = (f - 360) / 60;
    chx = 420 + 140 * t;
    chy = 660 - Math.sin(Math.PI * t) * 90;
  } else if (f > 420) {
    chx = 560;
  }

  // beat 2 (15.4-28.7s): starter -> finisher
  const b2 = fade(f, 466, 12) * fade(f, 838, 24, 1, 0);
  // beat 3 (28.7-33.2s): kalender hari 35 + truk panen
  const b3 = fade(f, 861, 10) * fade(f, 972, 26, 1, 0);
  // beat 4 (33.2-46.2s): cek kesehatan + culling
  const b4 = fade(f, 996, 10) * fade(f, 1360, 28, 1, 0);
  // beat 5 (46.2-69.3s): kemitraan + stabilitas harga
  const b5 = fade(f, 1390, 14);

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      {/* malam hari */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(8,12,22,0.5)', opacity: tintO }} />
      <div style={{ position: 'absolute', left: 820, top: rampTo(f, 20, 130, 980, 180), opacity: tintO }}>
        <Moon size={120} />
      </div>
      {Array.from({ length: 12 }).map((_, i) => {
        const x = 60 + rnd(i * 3 + 1) * 940;
        const y = 110 + rnd(i * 7 + 2) * 250;
        const tw = 0.5 + 0.5 * Math.sin(f / 9 + i * 1.7);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: 6,
              height: 6,
              borderRadius: 999,
              background: C.white,
              opacity: tintO * (0.25 + 0.55 * tw),
            }}
          />
        );
      })}

      {/* beat 1 */}
      <div style={{ position: 'absolute', inset: 0, opacity: b1 }}>
        <div style={{ position: 'absolute', left: 470, top: 220, transform: `scale(${1 + pulse * 0.18})` }}>
          <Bulb size={140} glow={pulse} />
        </div>
        <div style={{ position: 'absolute', left: chx, top: chy }}>
          <Chicken size={200} />
        </div>
        <div style={{ position: 'absolute', left: 600, top: 700 }}>
          <div style={{ width: 220, height: 16, borderRadius: 8, background: C.white, opacity: 0.9 }} />
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} style={{ position: 'absolute', left: 20 + i * 40, top: -14, width: 14, height: 14, borderRadius: 999, background: C.padi }} />
          ))}
        </div>
        <Chip label="Lighting Malam" at={195} x={180} y={210} />
      </div>

      {/* beat 2 */}
      <div style={{ position: 'absolute', inset: 0, opacity: b2 }}>
        <Chip label="Starter" at={470} x={250} y={230} goneAt={660} />
        <Chip label="Finisher" at={660} x={640} y={230} color={C.orange} />
        <div style={{ position: 'absolute', left: 330, top: 540, width: 420, height: 40, borderRadius: 20, background: C.white, opacity: 0.9 }} />
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 360 + i * 28 + sway(f + i * 7, 4, 30),
              top: 518 + sway(f + i * 11, 3, 24),
              opacity: fade(f, 470, 10) * fade(f, 600, 40, 1, 0),
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 999, background: C.padi }} />
          </div>
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 370 + i * 32,
              top: 522,
              opacity: fade(f, 570 + i * 4, 20),
              transform: `scale(${pop(f, 570 + i * 4)})`,
            }}
          >
            <div style={{ width: 22, height: 15, borderRadius: 7, background: C.orange }} />
          </div>
        ))}
        <div
          style={{
            position: 'absolute',
            left: 240,
            top: 640,
            opacity: fade(f, 470, 10) * fade(f, 660, 30, 1, 0),
            transform: `translateX(${rampTo(f, 660, 40, 0, -320)}px)`,
          }}
        >
          <Sack size={150} color={C.inkSoft} />
        </div>
        <div
          style={{
            position: 'absolute',
            left: 240,
            top: 640,
            opacity: fade(f, 690, 14),
            transform: `translateX(${rampTo(f, 690, 40, 320, 0)}px)`,
          }}
        >
          <Sack size={150} color={C.orange} />
        </div>
      </div>

      {/* beat 3 */}
      <div style={{ position: 'absolute', inset: 0, opacity: b3 }}>
        <Chip label="Hari 35" at={880} x={440} y={210} color={C.padi} fg={C.ink} />
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 430,
            width: 800,
            height: 120,
            overflow: 'hidden',
            borderRadius: 16,
            border: `3px solid ${C.line}`,
          }}
        >
          <div style={{ display: 'flex', height: '100%', transform: `translateX(${rampTo(f, 865, 95, 0, -1050)}px)` }}>
            {Array.from({ length: 16 }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: 100,
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRight: `2px solid ${C.line}`,
                  background: i === 14 ? C.padi : 'transparent',
                  color: i === 14 ? C.ink : C.white,
                  fontSize: 44,
                  fontWeight: 900,
                  fontFamily: FONT,
                }}
              >
                {i + 21}
              </div>
            ))}
          </div>
        </div>
        <div style={{ position: 'absolute', left: rampTo(f, 930, 66, 1000, 340), top: 640, opacity: fade(f, 930, 10) }}>
          <Truck size={280} />
        </div>
      </div>

      {/* beat 4 */}
      <div style={{ position: 'absolute', inset: 0, opacity: b4 }}>
        <Chip label="Cek Kesehatan" at={1005} x={420} y={200} />
        {(() => {
          const sx = rampTo(f, 1010, 290, 140, 960, false);
          const sO = f >= 1010 && f <= 1310 ? 1 : 0;
          return (
            <>
              <div
                style={{
                  position: 'absolute',
                  left: sx - 40,
                  top: 480,
                  width: 80,
                  height: 360,
                  opacity: sO * 0.5,
                  background: 'linear-gradient(90deg, rgba(58,167,193,0), rgba(58,167,193,0.55), rgba(58,167,193,0))',
                }}
              />
              <div style={{ position: 'absolute', left: sx - 2, top: 480, width: 4, height: 360, opacity: sO * 0.8, background: C.cool }} />
            </>
          );
        })()}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const slideY = i === 3 ? rampTo(f, 1255, 50, 0, 160) : 0;
          const o = i === 3 ? fade(f, 1290, 40, 1, 0) : 1;
          return (
            <div
              key={i}
              style={{ position: 'absolute', left: 170 + i * 140, top: 560 + slideY, transform: `scale(${pop(f, 1000 + i * 8)})`, opacity: o }}
            >
              <Chicken size={150} flip={i % 2 === 1} />
              {i === 3 ? (
                <div
                  style={{
                    position: 'absolute',
                    inset: -10,
                    borderRadius: 16,
                    border: `4px solid ${C.red}`,
                    opacity: fade(f, 1150, 12) * fade(f, 1250, 30, 1, 0.6),
                  }}
                />
              ) : null}
            </div>
          );
        })}
      </div>

      {/* beat 5 */}
      <div style={{ position: 'absolute', inset: 0, opacity: b5 }}>
        <div style={{ position: 'absolute', left: 210, top: 430, transform: `scale(${pop(f, 1395)})`, opacity: fade(f, 1395, 10) }}>
          <Person size={170} />
        </div>
        <Chip label="Peternak" at={1400} x={185} y={620} />
        <div style={{ position: 'absolute', left: 700, top: 440, transform: `scale(${pop(f, 1415)})`, opacity: fade(f, 1415, 10) }}>
          <Factory size={190} />
        </div>
        <Chip label="Inti" at={1420} x={770} y={650} />
        <DrawPath d="M390 470 H680" at={1440} dur={40} color={C.padi} width={8} dash={400} w={1080} h={1200} />
        <Chip label="Kandang + Ops" at={1450} x={370} y={415} size={26} />
        <DrawPath d="M680 570 H390" at={1470} dur={40} color={C.cool} width={8} dash={400} w={1080} h={1200} />
        <Chip label="Sarana + Harga" at={1480} x={390} y={590} size={26} />
        <svg width={760} height={360} viewBox="0 0 760 360" style={{ position: 'absolute', left: 160, top: 480, opacity: fade(f, 1620, 15) }}>
          <line x1="10" y1="350" x2="750" y2="350" stroke={C.line} strokeWidth="3" />
          <line x1="10" y1="350" x2="10" y2="20" stroke={C.line} strokeWidth="3" />
          <path
            d="M20 300 L90 250 L160 310 L230 210 L300 300 L370 170 L440 280 L510 140 L580 250 L650 120 L720 200"
            fill="none"
            stroke={C.red}
            strokeWidth="7"
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray={1400}
            strokeDashoffset={1400 * (1 - ramp(f, 1650, 220, false))}
          />
          <path
            d="M20 260 C180 240 360 220 740 190"
            fill="none"
            stroke={C.green}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={800}
            strokeDashoffset={800 * (1 - ramp(f, 1730, 220, false))}
          />
        </svg>
        <Chip label="Pasar" at={1900} x={760} y={560} color={C.red} size={28} />
        <Chip label="Mitra" at={1960} x={760} y={640} color={C.green} size={28} />
      </div>
    </AbsoluteFill>
  );
};
