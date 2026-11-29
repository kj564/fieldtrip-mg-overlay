import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { C, fade, FONT, ramp, rampTo, sway } from '../lib';
import { BarnFront, Chicken, Cow, Pin } from '../shapes';
import { DrawPath } from '../ui';

const chipStyle: React.CSSProperties = {
  background: 'rgba(255,255,255,0.14)',
  color: C.white,
  borderRadius: 999,
  padding: '8px 20px',
  fontSize: 26,
  fontWeight: 700,
};

export const Pembuka: React.FC = () => {
  const f = useCurrentFrame();

  // parallax backdrop siluet
  const bgY = sway(f, 8, 90);

  // cover card: muncul -> menyusut jadi chip pojok kiri atas
  const cardScale = rampTo(f, 270, 22, 1, 0.36);
  const cardX = rampTo(f, 270, 22, 90, 96);
  const cardY = rampTo(f, 270, 22, 320, 96);
  const cardO = fade(f, 10, 10) * fade(f, 730, 30, 1, 0);

  // rute map pin: kampus -> kandang
  const p = ramp(f, 300, 150, false);
  const mapO = fade(f, 285, 12);
  const pinX = rampTo(f, 300, 150, 170, 850, false);
  const pinY = 820 - Math.sin(Math.PI * p) * 110;
  const pinScale = f >= 450 ? 1 + 0.25 * Math.max(0, 1 - (f - 450) / 8) : 1;

  // split hewan
  const chx = rampTo(f, 555, 26, -420, 120);
  const cwx = rampTo(f, 570, 26, 1360, 720);

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      {/* parallax siluet */}
      <div style={{ position: 'absolute', left: -40, top: 940 + bgY, opacity: 0.32 }}>
        <BarnFront w={560} seal={1} />
      </div>
      <div style={{ position: 'absolute', left: 620, top: 990 - bgY, opacity: 0.28 }}>
        <Chicken size={150} />
      </div>

      {/* cover card (teks wajib tugas) */}
      <div
        style={{
          position: 'absolute',
          left: cardX,
          top: cardY,
          width: 900,
          opacity: cardO,
          transform: `scale(${cardScale})`,
          transformOrigin: 'top left',
          background: C.card,
          borderRadius: 28,
          padding: '44px 48px',
          border: '2px solid rgba(255,255,255,0.22)',
        }}
      >
        <div style={{ fontSize: 54, fontWeight: 900, color: C.white, letterSpacing: 1 }}>LAPORAN FIELD TRIP</div>
        <div style={{ fontSize: 32, fontWeight: 700, color: C.padi, marginTop: 12 }}>
          Kandang Ayam Broiler &amp; Sapi Potong — Fapet IPB
        </div>
        <div style={{ fontSize: 34, fontWeight: 800, color: C.white, marginTop: 22 }}>
          Muhammad Ilhami — A0401261031
        </div>
        <div style={{ display: 'flex', gap: 14, marginTop: 22 }}>
          <span style={chipStyle}>Pertanian Inovatif</span>
          <span style={chipStyle}>Bapak Ibnul Qayyim</span>
        </div>
      </div>

      {/* rute kunjungan */}
      <div style={{ position: 'absolute', left: 120, top: 780, opacity: mapO }}>
        <svg width={110} height={96} viewBox="0 0 110 96">
          <polygon points="10,34 55,8 100,34" fill={C.white} opacity={0.9} />
          <rect x="18" y="34" width="74" height="50" fill={C.white} opacity={0.75} />
          <rect x="30" y="46" width="12" height="38" fill={C.ink} opacity={0.5} />
          <rect x="49" y="46" width="12" height="38" fill={C.ink} opacity={0.5} />
          <rect x="68" y="46" width="12" height="38" fill={C.ink} opacity={0.5} />
        </svg>
      </div>
      <div style={{ position: 'absolute', left: 800, top: 740, opacity: mapO }}>
        <BarnFront w={220} seal={1} />
      </div>
      <DrawPath d="M170 860 C360 760 520 930 850 830" at={300} dur={150} color={C.padi} width={7} dash={800} w={1080} h={1200} />
      <div style={{ position: 'absolute', left: pinX - 35, top: pinY - 84, transform: `scale(${pinScale})`, opacity: mapO }}>
        <Pin size={70} />
      </div>

      {/* split intro ayam & sapi */}
      <div style={{ position: 'absolute', left: chx, top: 560, opacity: fade(f, 555, 10) }}>
        <Chicken size={230} />
      </div>
      <div style={{ position: 'absolute', left: cwx, top: 540, opacity: fade(f, 570, 10) }}>
        <Cow size={300} />
      </div>
    </AbsoluteFill>
  );
};
