import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Sequence, delayRender, continueRender, interpolate, spring, staticFile, useCurrentFrame } from 'remotion';
import { C, C2, FPS, SPRING, T, clamp } from './theme';
import { CAPS, SCENE_TAGS, Cap, HOOK, END } from './data';
import { PAGE_NAME } from './brand';

const FONTS: [string, string, string][] = [
  ['Hind', '600', 'hind-siliguri-bengali-600-normal.woff2'],
  ['Hind', '700', 'hind-siliguri-bengali-700-normal.woff2'],
  ['NSB', '800', 'noto-serif-bengali-bengali-800-normal.woff2'],
];
export const useFonts = () => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(FONTS.map(([f, w, u]) => new FontFace(f, `url(${staticFile('fonts/' + u)})`, { weight: w }).load().then((ff) => document.fonts.add(ff))))
      .then(() => continueRender(h))
      .catch(() => continueRender(h));
  }, [h]);
};

// 540x960 design space scaled to 1080x1920. Slow push-in (default 5 %) + soft fade-in. Pass push={0} when the scene uses <Cam>.
export const Stage: React.FC<{ dur: number; push?: number; children: React.ReactNode; bg?: string }> = ({ dur, push = 0.05, children, bg }) => {
  const f = useCurrentFrame();
  const sc = 1 + push * (f / dur);
  const op = interpolate(f, [0, 4], [0.55, 1], clamp);
  return (
    <AbsoluteFill style={{ background: bg ?? C.beige, opacity: op }}>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${sc})`, transformOrigin: '50% 58%' }}>
        <div style={{ width: 540, height: 960, transform: 'scale(2)', transformOrigin: '0 0', position: 'relative', overflow: 'hidden' }}>
          <svg width={540} height={960} viewBox="0 0 540 960" style={{ position: 'absolute', left: 0, top: 0 }}>{children}</svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// {word} = gold highlight. \n = deliberate line break.
const parse = (t: string) =>
  t.split('\n').map((line, i) => (
    <div key={i}>
      {line.split(/(\{[^}]+\})/).map((p, j) =>
        p.startsWith('{') ? <b key={j} style={{ color: C2.gold }}>{p.slice(1, -1)}</b> : <span key={j}>{p}</span>
      )}
    </div>
  ));

/** Caption: dark translucent pill, white text, gold keywords. Centre at 72 % of screen height (design y≈690, below the faces, above the very bottom). Fade in 3 f, out 3 f. */
const Caption: React.FC<{ cap: Cap; len: number }> = ({ cap, len }) => {
  const f = useCurrentFrame();
  const inn = interpolate(f, [0, 3], [0, 1], clamp);
  const out = interpolate(f, [len - 3, len], [1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 690, transform: `translateY(calc(-50% + ${(1 - inn) * 6}px))`, display: 'flex', justifyContent: 'center', opacity: inn * out }}>
      <div style={{ padding: '7px 18px 8px', borderRadius: 10, background: 'rgba(21,28,23,0.86)', boxShadow: '0 3px 10px #0004', fontFamily: 'Hind', fontWeight: 700, fontSize: 26, lineHeight: 1.3, color: '#fff', textAlign: 'center', whiteSpace: 'nowrap' }}>
        {cap.who && <div style={{ fontSize: 13, fontWeight: 600, color: '#b9c4bb', marginBottom: 1 }}>● {cap.who}</div>}
        {parse(cap.t)}
      </div>
    </div>
  );
};

/** Hook banner — two-line gold Bengali serif on a dark-green plate, top 15–26 % of the screen, 0.0–4.2 s in the reference. */
const Hook: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS;
  if (!HOOK || t < HOOK.s || t > HOOK.e + 0.2) return null;
  const k = interpolate(t, [HOOK.s, HOOK.s + 0.2, HOOK.e, HOOK.e + 0.2], [0, 1, 1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 67, right: 67, top: 143, opacity: k, transform: `translateY(${(1 - k) * -10}px)`, padding: '14px 16px 16px', borderRadius: 6, background: `linear-gradient(90deg, ${C2.panel}, ${C2.panel2})`, boxShadow: '0 6px 18px #0006', fontFamily: 'NSB', fontWeight: 800, fontSize: 34, lineHeight: 1.28, color: C2.gold, textAlign: 'center' }}>
      {HOOK.text.split('\n').map((l, i) => <div key={i}>{l}</div>)}
    </div>
  );
};

/** Scene tag chip (where/when): small dark-green chip, top-centre at y≈155. Hidden while the hook is on screen. */
const SceneTag: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS;
  if (HOOK && t < HOOK.e + 0.2) return null;
  const tag = SCENE_TAGS.find((x) => t >= x.s + 0.15 && t < x.e);
  if (!tag) return null;
  const sp = spring({ frame: f - T(tag.s + 0.15), fps: FPS, config: SPRING });
  const out = interpolate(t, [tag.e - 0.15, tag.e], [1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: '50%', top: 140, transform: `translateX(-50%) scale(${0.85 + 0.15 * Math.min(1, sp)})`, opacity: Math.min(1, sp) * out, padding: '5px 18px 6px', borderRadius: 6, background: C2.panel, boxShadow: '0 3px 10px #0004', fontFamily: 'Hind', fontWeight: 700, fontSize: 21, lineHeight: 1.25, color: '#fff', whiteSpace: 'nowrap' }}>
      {tag.tag}
    </div>
  );
};

/** End card: darkens the last scene, then reveals line1 → question box → comment chip → channel plate → follow button, ~1 s apart. */
const EndCard: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS;
  if (!END || t < END.s) return null;
  const dim = interpolate(t, [END.s, END.s + 1.0], [0, 0.86], clamp);
  const rev = (at: number) => spring({ frame: f - T(END.s + at), fps: FPS, config: SPRING });
  const a = rev(0.5), b = rev(2.2), c = rev(3.2), d = rev(4.2), e = rev(6.0);
  const slide = (k: number) => ({ opacity: Math.min(1, k), transform: `translateY(${(1 - Math.min(1, k)) * 14}px)` });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `rgba(14,10,8,${dim})` }} />
      <div style={{ position: 'absolute', inset: 0 }}>
        <div style={{ width: 540, height: 960, transform: 'scale(2)', transformOrigin: '0 0', position: 'relative', textAlign: 'center' }}>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 150, fontFamily: 'NSB', fontWeight: 800, fontSize: 36, lineHeight: 1.3, color: '#fff', ...slide(a) }}>{END.line1.split('\n').map((l, i) => <div key={i}>{l}</div>)}</div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 300, ...slide(b) }}><span style={{ display: 'inline-block', padding: '8px 22px', borderRadius: 4, background: C2.gold, color: '#2B1D14', fontFamily: 'NSB', fontWeight: 800, fontSize: 32 }}>{END.box}</span></div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 372, ...slide(c) }}><span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: 6, background: 'rgba(255,255,255,0.14)', color: '#fff', fontFamily: 'Hind', fontWeight: 700, fontSize: 20 }}>💬 {END.comment}</span></div>
          <div style={{ position: 'absolute', left: 70, right: 70, top: 440, padding: '12px 10px 12px', borderRadius: 8, background: C2.panel, ...slide(d) }}>
            <div style={{ fontFamily: 'Hind', fontWeight: 700, fontSize: 40, color: C2.gold, lineHeight: 1.1 }}>{END.channel} ·</div>
            <div style={{ fontFamily: 'Hind', fontWeight: 600, fontSize: 15, color: '#cfe0d6', marginTop: 4 }}>{END.tagline}</div>
          </div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 548, ...slide(e) }}><span style={{ display: 'inline-block', padding: '7px 22px', borderRadius: 22, background: C2.gold, color: '#2B1D14', fontFamily: 'Hind', fontWeight: 700, fontSize: 20 }}>＋ {END.follow}</span></div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Overlay: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', inset: 0 }}>
        <div style={{ width: 540, height: 960, transform: 'scale(2)', transformOrigin: '0 0', position: 'relative' }}>
          {PAGE_NAME !== '' && (
            <div style={{ position: 'absolute', left: 30, top: 62, display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'Hind', fontWeight: 600, fontSize: 16, color: '#fff', textShadow: '0 1px 4px #0008' }}>
              <i style={{ width: 6, height: 6, borderRadius: '50%', background: C2.gold, display: 'inline-block' }} />{PAGE_NAME}
            </div>
          )}
          <Hook />
          <SceneTag />
          {CAPS.map((c, i) => {
            const len = T(c.e + 0.12) - T(c.s);
            return (
              <Sequence key={i} from={T(c.s)} durationInFrames={len}>
                <Caption cap={c} len={len} />
              </Sequence>
            );
          })}
        </div>
      </div>
      {/* soft vignette (corners only) + very light animated grain */}
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, transparent 62%, rgba(30,15,5,0.22) 100%)', pointerEvents: 'none' }} />
      <AbsoluteFill style={{ opacity: 0.06, mixBlendMode: 'multiply', pointerEvents: 'none', backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' seed='${(f % 3) + 1}'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.9 0'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")` }} />
      <EndCard />
    </AbsoluteFill>
  );
};
