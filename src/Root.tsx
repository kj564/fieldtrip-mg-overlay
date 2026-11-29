import React from 'react';
import { AbsoluteFill, Composition, Sequence } from 'remotion';
import { Pembuka } from './scenes/Pembuka';
import { Bagian1 } from './scenes/Bagian1';
import { Bagian2 } from './scenes/Bagian2';
import { Bagian3 } from './scenes/Bagian3';
import { Bagian4 } from './scenes/Bagian4';
import { Penutup } from './scenes/Penutup';

const FPS = 30;
const W = 1080;
const H = 1200;

/** Durasi tiap segmen dalam frame (30fps) = detik transkrip x 30 */
export const SEG = {
  pembuka: 786, // 26.2s
  bag1: 1335, // 44.5s
  bag2: 1512, // 50.4s
  bag3: 2079, // 69.3s
  bag4: 1296, // 43.2s
  penutup: 486, // 16.2s
};

const Overlay: React.FC = () => {
  const o1 = SEG.pembuka;
  const o2 = o1 + SEG.bag1;
  const o3 = o2 + SEG.bag2;
  const o4 = o3 + SEG.bag3;
  const o5 = o4 + SEG.bag4;
  const total = o5 + SEG.penutup;
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={SEG.pembuka}>
        <Pembuka />
      </Sequence>
      <Sequence from={o1} durationInFrames={SEG.bag1}>
        <Bagian1 />
      </Sequence>
      <Sequence from={o2} durationInFrames={SEG.bag2}>
        <Bagian2 />
      </Sequence>
      <Sequence from={o3} durationInFrames={SEG.bag3}>
        <Bagian3 />
      </Sequence>
      <Sequence from={o4} durationInFrames={SEG.bag4}>
        <Bagian4 />
      </Sequence>
      <Sequence from={o5} durationInFrames={SEG.penutup}>
        <Penutup />
      </Sequence>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition
    id="overlay"
    component={Overlay}
    durationInFrames={7494}
    fps={FPS}
    width={W}
    height={H}
  />
);
