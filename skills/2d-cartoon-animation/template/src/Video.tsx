import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { FPS, T, clamp } from './theme';
import { TOTAL, SFX, TRANS, TransType, MUSIC, RMS } from './data';
import { Overlay, useFonts } from './chrome';
import { SCENES } from './scenes';

/** default durations (s) measured from the reference video */
const DEF: Record<TransType, number> = { cut: 0, dissolve: 0.2, flash: 0.25, blur: 0.3, glitch: 0.4, garland: 0.3, fadeblack: 1.0 };
const tri = (t: number, at: number, half: number) => Math.max(0, 1 - Math.abs(t - at) / Math.max(half, 1e-6)); // 0→1→0 peak at `at`

/** marigold garland strands sweeping right→left across the cut (reference 56.5–56.8 s) */
const Garland: React.FC<{ p: number }> = ({ p }) => {
  const off = (1 - 2 * p) * 1300;
  const strands = [0, 1, 2, 3, 4, 5, 6, 7];
  return (
    <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
      {strands.map((i) => {
        const x = 140 * i + 40 + off + (i % 2) * 30, len = 900 + ((i * 197) % 700);
        return (
          <g key={i}>
            <line x1={x} y1={0} x2={x} y2={len} stroke="#8a5a14" strokeWidth={3} />
            {Array.from({ length: Math.floor(len / 34) }, (_, j) => (
              <circle key={j} cx={x + Math.sin(j * 1.3 + i) * 3} cy={14 + j * 34} r={15} fill={(j + i) % 3 === 0 ? '#F59E0B' : (j + i) % 3 === 1 ? '#FBBF24' : '#EA7A1A'} />
            ))}
          </g>
        );
      })}
    </svg>
  );
};

export const Video: React.FC = () => {
  useFonts();
  const f = useCurrentFrame();
  const t = f / FPS;
  const tr = (type: TransType) => TRANS.filter((x) => x.type === type).map((x) => ({ at: x.at, d: x.dur ?? DEF[type] }));

  // layered effects --------------------------------------------------------
  let blurPx = 0; tr('blur').forEach(({ at, d }) => { blurPx = Math.max(blurPx, 16 * tri(t, at, d / 2)); });
  let glitchX = 0, glitchOn = 0; tr('glitch').forEach(({ at, d }) => { const k = tri(t, at + d / 2 - 0.05, d / 2); if (k > 0) { glitchOn = Math.max(glitchOn, k); glitchX = (f % 2 ? 1 : -1) * 14 * k; } });
  let flash = 0; tr('flash').forEach(({ at, d }) => { flash = Math.max(flash, tri(t, at, d / 2)); });
  let black = 0; tr('fadeblack').forEach(({ at, d }) => { black = Math.max(black, interpolate(t, [at, at + d], [0, 1], clamp)); });
  const garland = tr('garland').find(({ at, d }) => t >= at - d / 2 && t <= at + d / 2);

  // dissolve = overlapping sequences
  const ov = (i: number) => { const x = TRANS.find((q) => q.type === 'dissolve' && Math.abs(q.at - SCENES[i]?.s) < 0.02); return x ? T(x.dur ?? DEF.dissolve) : 0; };

  return (
    <AbsoluteFill style={{ background: '#DDCFB7' }}>
      <AbsoluteFill style={{ filter: blurPx > 0.3 ? `blur(${blurPx}px)` : undefined, transform: glitchX ? `translateX(${glitchX}px)` : undefined }}>
        {SCENES.map(({ s, e, C: Comp }, i) => {
          const lead = ov(i), tail = ov(i + 1);
          const from = T(s) - lead, len = T(e) - T(s) + lead + tail;
          return (
            <Sequence key={i} from={from} durationInFrames={len}>
              <Fade lead={lead}><Comp t0={s - lead / FPS} dur={T(e) - T(s)} /></Fade>
            </Sequence>
          );
        })}
      </AbsoluteFill>
      {glitchOn > 0 && <AbsoluteFill style={{ opacity: 0.35 * glitchOn, backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.5) 0 2px, transparent 2px 6px)', mixBlendMode: 'multiply' }} />}
      {flash > 0 && <AbsoluteFill style={{ background: '#FFE2B8', opacity: 0.75 * flash }} />}
      {garland && <Garland p={(t - (garland.at - garland.d / 2)) / garland.d} />}
      <Overlay />
      {black > 0 && <AbsoluteFill style={{ background: '#000', opacity: black }} />}
      <Audio src={staticFile('voice.mp3')} volume={1} />
      <Audio
        src={staticFile(MUSIC.file ?? 'sfx/music.wav')}
        volume={(fr) => {
          // duck under the voice (smoothed over ±4 frames), fade in 2 s, fade out 3 s
          let a = 0; for (let k = -4; k <= 4; k++) a += RMS[Math.max(0, Math.min(RMS.length - 1, fr + k))] ?? 0;
          a /= 9;
          const duck = interpolate(a, [0.05, 0.25], [1, 0.55], clamp);
          const fi = interpolate(fr, [0, 60], [0, 1], clamp), fo = interpolate(fr, [T(TOTAL) - 90, T(TOTAL)], [1, 0], clamp);
          return MUSIC.volume * duck * fi * fo;
        }}
      />
      {SCENES.slice(1).map(({ s }, i) => {
        const tt = TRANS.find((q) => Math.abs(q.at - s) < 0.02)?.type ?? 'cut';
        const whoosh = tt === 'blur' || tt === 'garland' || tt === 'glitch';
        return (
          <Sequence key={`k${i}`} from={T(s) - (whoosh ? 4 : 0)}>
            <Audio src={staticFile(whoosh ? 'sfx/whoosh.wav' : 'sfx/tick.wav')} volume={whoosh ? 0.3 : 0.16} />
          </Sequence>
        );
      })}
      {SFX.map(([n, s, v], i) => (
        <Sequence key={`x${i}`} from={T(s)}>
          <Audio src={staticFile(`sfx/${n}.wav`)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const Fade: React.FC<{ lead: number; children: React.ReactNode }> = ({ lead, children }) => {
  const f = useCurrentFrame();
  const o = lead > 0 ? interpolate(f, [0, lead], [0, 1], clamp) : 1;
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};
