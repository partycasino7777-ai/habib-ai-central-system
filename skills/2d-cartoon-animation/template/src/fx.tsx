import React from 'react';
import { Easing, interpolate, spring } from 'remotion';
import { C, C2, FPS, SPRING, bn, clamp } from './theme';

/**
 * fx.tsx — effects measured from the reference video (all SVG, 540x960 design space).
 * Every component takes the local frame `f` as a prop so it can be unit-rendered.
 */

const pop = (f: number, cfg = SPRING) => spring({ frame: f, fps: FPS, config: cfg });
const OVER = { damping: 9, stiffness: 220, mass: 0.7 }; // overshoot pop for stickers / reactions

// ───────────── camera ─────────────
/** Camera move for one shot. from/to = [scale, panX, panY]. Typical: push-in 1→1.08 over the shot, or pull-back 1.35→1 for a reveal. */
export const Cam: React.FC<{ f: number; dur: number; from?: [number, number, number]; to?: [number, number, number]; origin?: [number, number]; children: React.ReactNode }> = ({
  f, dur, from = [1, 0, 0], to = [1.06, 0, 0], origin = [270, 520], children,
}) => {
  const p = interpolate(f, [0, Math.max(1, dur)], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const s = from[0] + (to[0] - from[0]) * p, x = from[1] + (to[1] - from[1]) * p, y = from[2] + (to[2] - from[2]) * p;
  return <g transform={`translate(${origin[0] + x},${origin[1] + y}) scale(${s}) translate(${-origin[0]},${-origin[1]})`}>{children}</g>;
};

/** Depth-of-field: wrap far background (shop shelves, windows) in <Blur amount={2.5}>. Foreground characters stay sharp. */
export const Blur: React.FC<{ amount: number; children: React.ReactNode }> = ({ amount, children }) => {
  const id = `bl${String(amount).replace('.', '_')}`;
  return (
    <>
      <defs><filter id={id} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={amount} /></filter></defs>
      <g filter={`url(#${id})`}>{children}</g>
    </>
  );
};

// ───────────── light & atmosphere ─────────────
/** Warm out-of-focus lights ("flutter" / shimmer). Twinkle is slow (period ≈ 1.5–3 s) and drift is ~0.15 px/frame. */
export const Bokeh: React.FC<{ f: number; n?: number; y0?: number; y1?: number; color?: string; opacity?: number; seed?: number }> = ({
  f, n = 9, y0 = 40, y1 = 300, color = '#FFD98A', opacity = 0.55, seed = 3,
}) => {
  const r = (i: number, k: number) => { const v = Math.sin((i + 1) * 12.9898 * (k + seed)) * 43758.5453; return v - Math.floor(v); };
  return (
    <>
      <defs>
        <radialGradient id="bokehG"><stop offset="0" stopColor={color} stopOpacity="0.9" /><stop offset="0.6" stopColor={color} stopOpacity="0.35" /><stop offset="1" stopColor={color} stopOpacity="0" /></radialGradient>
      </defs>
      {Array.from({ length: n }, (_, i) => {
        const x = r(i, 1) * 540, y = y0 + r(i, 2) * (y1 - y0) + Math.sin(f / (60 + i * 7) + i) * 4;
        const rad = 12 + r(i, 3) * 26;
        const tw = 0.65 + 0.35 * Math.sin(f / (22 + i * 3) + i * 1.7);
        return <circle key={i} cx={x} cy={y} r={rad} fill="url(#bokehG)" opacity={opacity * tw} />;
      })}
    </>
  );
};

/** Four-point sparkle; use around money, food, "wow" words. Pulses scale 0→1→0. */
export const Sparkle: React.FC<{ x: number; y: number; f: number; start?: number; size?: number; color?: string; period?: number }> = ({ x, y, f, start = 0, size = 14, color = '#FFF3C4', period = 26 }) => {
  const p = ((f - start) % period + period) % period / period;
  const k = Math.sin(Math.PI * p);
  if (f < start) return null;
  return <path d={`M${x} ${y - size * k} Q${x} ${y} ${x + size * k} ${y} Q${x} ${y} ${x} ${y + size * k} Q${x} ${y} ${x - size * k} ${y} Q${x} ${y} ${x} ${y - size * k}Z`} fill={color} opacity={0.95} />;
};

/** Soft ground/contact shadow under a prop, plate, glass or character. */
export const CastShadow: React.FC<{ x: number; y: number; w: number; h?: number; opacity?: number }> = ({ x, y, w, h = 14, opacity = 0.28 }) => (
  <>
    <defs><radialGradient id="castG"><stop offset="0" stopColor="#1a0d06" stopOpacity="1" /><stop offset="1" stopColor="#1a0d06" stopOpacity="0" /></radialGradient></defs>
    <ellipse cx={x} cy={y} rx={w / 2} ry={h} fill="url(#castG)" opacity={opacity} />
  </>
);

/** Rising steam (tea/food). */
export const Steam: React.FC<{ x: number; y: number; f: number; k?: number }> = ({ x, y, f, k = 0 }) => (
  <path d={`M${x} ${y} q-6 -12 0 -22 q6 -10 0 -22`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.3 + 0.25 * Math.sin(f / 9 + k)} transform={`translate(0,${-(((f + k * 9) % 30) * 0.6)})`} strokeLinecap="round" />
);

// ───────────── numbers & counters ─────────────
/**
 * Rolling money/number panel (reference 31.0 s → 34.8 s).
 * Dark-green panel, label on top, gold serif number, year pill underneath.
 * Count uses ease-in-out cubic over ~3.8 s (slow start, fast middle, slow settle).
 * When the count ends (flipAt) the number turns coral-red with a small bounce = "final total".
 */
export const Counter: React.FC<{
  f: number; start: number; dur: number; from: number; to: number; label: string; yearFrom?: number; yearTo?: number;
  y?: number; flipAt?: number; unit?: string; appear?: number;
}> = ({ f, start, dur, from, to, label, yearFrom, yearTo, y = 250, flipAt, unit = '৳', appear = 0 }) => {
  const v = Math.round(interpolate(f, [start, start + dur], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) }));
  const k = pop(f - appear);
  const flipped = flipAt !== undefined && f >= flipAt;
  const bounce = flipped ? 1 + 0.08 * Math.max(0, 1 - (f - flipAt!) / 8) * Math.cos((f - flipAt!) * 0.9) : 1;
  const year = yearFrom !== undefined && yearTo !== undefined ? Math.round(interpolate(f, [start, start + dur], [yearFrom, yearTo], clamp)) : undefined;
  return (
    <g transform={`translate(270,${y}) scale(${0.92 + 0.08 * Math.min(1, k)})`} opacity={Math.min(1, k)}>
      <defs>
        <linearGradient id="cntBg" x1="0" x2="1"><stop offset="0" stopColor={C2.panel} /><stop offset="1" stopColor={C2.panel2} /></linearGradient>
        <linearGradient id="goldTx" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#F6DC8A" /><stop offset="1" stopColor="#D9A93A" /></linearGradient>
      </defs>
      <rect x={-196} y={-84} width={392} height={176} rx={10} fill="url(#cntBg)" />
      <rect x={-196} y={-84} width={392} height={176} rx={10} fill="none" stroke="#ffffff22" strokeWidth={1.5} />
      <text y={-38} textAnchor="middle" fontFamily="Hind" fontWeight={600} fontSize={22} fill="#fff" opacity={0.92}>{label}</text>
      <g transform={`scale(${bounce})`}>
        <text y={34} textAnchor="middle" fontFamily="NSB" fontWeight={800} fontSize={72} fill={flipped ? C2.coral : 'url(#goldTx)'}>{unit}{bn(v.toLocaleString('en-US'))}</text>
      </g>
      {year !== undefined && (
        <>
          <rect x={-46} y={52} width={92} height={28} rx={14} fill="#ffffff14" />
          <text y={73} textAnchor="middle" fontFamily="NSB" fontWeight={800} fontSize={18} fill="#fff" opacity={0.9}>{bn(year)}</text>
        </>
      )}
    </g>
  );
};

/** Stack of paper bills that grows with a counter. n = how many sheets are visible (0–6). */
export const BillStack: React.FC<{ x: number; y: number; n: number; f: number }> = ({ x, y, n, f }) => (
  <g transform={`translate(${x},${y})`}>
    {Array.from({ length: Math.min(6, n) }, (_, i) => {
      const k = pop(f - i * 3);
      return (
        <g key={i} transform={`translate(${(i - 2.5) * 16},${-i * 4 + (1 - Math.min(1, k)) * -30}) rotate(${(i % 2 ? 1 : -1) * (4 + i * 2)})`} opacity={Math.min(1, k)}>
          <rect x={-46} y={-60} width={92} height={120} rx={4} fill="#FBF7F0" />
          <rect x={-34} y={-44} width={44} height={5} rx={2} fill="#cdbfa8" /><rect x={-34} y={-30} width={60} height={5} rx={2} fill="#cdbfa8" />
          <rect x={-34} y={-16} width={36} height={5} rx={2} fill="#cdbfa8" />
          <text x={-34} y={40} fontFamily="NSB" fontWeight={800} fontSize={16} fill={C.red}>৳</text>
        </g>
      );
    })}
  </g>
);

// ───────────── insert (cut-away) cards ─────────────
/** Restaurant bill on a wooden board — appears with a pop and a slight rock. rows = [item, amount] */
export const BillCard: React.FC<{ x: number; y: number; f: number; start?: number; rows: [string, string][]; total: string; k?: number }> = ({ x, y, f, start = 0, rows, total, k = 1 }) => {
  const p = pop(f - start);
  return (
    <g transform={`translate(${x},${y}) rotate(${Math.sin(f / 18) * 0.8}) scale(${k * (0.9 + 0.1 * Math.min(1, p))})`} opacity={Math.min(1, p)}>
      <rect x={-96} y={-138} width={192} height={276} rx={10} fill="#5A3A24" />
      <rect x={-86} y={-128} width={172} height={256} rx={6} fill="#FBF7F0" />
      <text y={-96} textAnchor="middle" fontFamily="NSB" fontWeight={800} fontSize={26} fill="#2B1D14">বিল</text>
      {rows.map(([a, b], i) => (
        <g key={i}>
          <text x={-70} y={-58 + i * 30} fontFamily="Hind" fontWeight={600} fontSize={17} fill="#4a3a2e">{a}</text>
          <text x={70} y={-58 + i * 30} textAnchor="end" fontFamily="Hind" fontWeight={700} fontSize={17} fill="#2B1D14">{b}</text>
        </g>
      ))}
      <path d={`M-70 ${-58 + rows.length * 30 - 14} H70`} stroke="#2B1D14" strokeWidth={2} />
      <text x={-70} y={-58 + rows.length * 30 + 22} fontFamily="Hind" fontWeight={700} fontSize={18} fill="#2B1D14">মোট</text>
      <text x={70} y={-58 + rows.length * 30 + 26} textAnchor="end" fontFamily="NSB" fontWeight={800} fontSize={32} fill={C.red}>{total}</text>
    </g>
  );
};

/** Tear-off calendar: drops in from above with a bounce. */
export const CalendarCard: React.FC<{ x: number; y: number; f: number; start?: number; month: string; day: string }> = ({ x, y, f, start = 0, month, day }) => {
  const p = spring({ frame: f - start, fps: FPS, config: { damping: 11, stiffness: 130, mass: 0.9 } });
  return (
    <g transform={`translate(${x},${y + (1 - p) * -220}) rotate(${(1 - p) * -6})`} opacity={Math.min(1, p * 1.5)}>
      <rect x={-52} y={-60} width={104} height={118} rx={8} fill="#F8F4EC" />
      <path d="M-52 -52 a8 8 0 0 1 8 -8 h88 a8 8 0 0 1 8 8 v26 h-104Z" fill="#B7352B" />
      <text y={-38} textAnchor="middle" fontFamily="Hind" fontWeight={700} fontSize={15} fill="#fff">{month}</text>
      <text y={30} textAnchor="middle" fontFamily="NSB" fontWeight={800} fontSize={58} fill="#2B1D14">{day}</text>
    </g>
  );
};

/** Gold target reticle — "find the weak spot" beats. Rotates slowly, scales in with overshoot. */
export const Reticle: React.FC<{ x: number; y: number; f: number; start?: number; r?: number }> = ({ x, y, f, start = 0, r = 38 }) => {
  const k = pop(f - start, OVER);
  return (
    <g transform={`translate(${x},${y}) scale(${Math.min(1.1, k)}) rotate(${(f - start) * 1.2})`} opacity={Math.min(1, k)} stroke="#E9C46A" strokeWidth={4} fill="none" strokeLinecap="round">
      <circle r={r} /><circle r={r * 0.45} />
      <path d={`M0 ${-r - 12} V${-r + 10} M0 ${r + 12} V${r - 10} M${-r - 12} 0 H${-r + 10} M${r + 12} 0 H${r - 10}`} />
    </g>
  );
};

// ───────────── reactions & stickers ─────────────
/** kind: 'q' (??? bubble), 'heart' (heart-eyes), 'sweat' (nervous drop), 'bang' (!), 'laugh' (হা হা). x,y = anchor near the head. */
export const Reaction: React.FC<{ kind: 'q' | 'heart' | 'sweat' | 'bang' | 'laugh'; x: number; y: number; f: number; start: number; dur?: number; text?: string }> = ({ kind, x, y, f, start, dur = 36, text }) => {
  const lf = f - start;
  if (lf < 0 || lf > dur) return null;
  const k = pop(lf, OVER), out = interpolate(lf, [dur - 6, dur], [1, 0], clamp);
  if (kind === 'q') return (
    <g transform={`translate(${x},${y}) scale(${k})`} opacity={out}>
      <rect x={-34} y={-24} width={68} height={40} rx={18} fill="#F6EFE8" stroke="#00000022" strokeWidth={2} />
      <path d="M-8 16 L-16 30 L8 16Z" fill="#F6EFE8" />
      <text y={8} textAnchor="middle" fontFamily="Hind" fontWeight={700} fontSize={26} fill="#2B1D14">???</text>
    </g>
  );
  if (kind === 'heart') return (
    <g opacity={out}>
      {[-16, 16].map((dx, i) => (
        <path key={i} transform={`translate(${x + dx},${y - lf * 0.5}) scale(${0.9 * k})`} d="M0 6 C-12 -4 -10 -14 0 -8 C10 -14 12 -4 0 6Z" fill="#E5484D" />
      ))}
    </g>
  );
  if (kind === 'sweat') return (
    <path transform={`translate(${x},${y + lf * 0.9}) scale(${k})`} d="M0 -12 C8 0 8 8 0 10 C-8 8 -8 0 0 -12Z" fill="#8EC5F0" opacity={out} />
  );
  if (kind === 'bang') return (
    <g transform={`translate(${x},${y}) scale(${k})`} opacity={out}>
      <path d="M-5 -26 h10 l-2 30 h-6Z M-5 10 h10 v10 h-10Z" fill="#E5484D" />
    </g>
  );
  return (
    <text transform={`translate(${x},${y - lf * 0.6}) rotate(${Math.sin(lf / 3) * 6}) scale(${k})`} textAnchor="middle" fontFamily="Hind" fontWeight={700} fontSize={22} fill={C2.gold} opacity={out}>{text ?? 'হা হা'}</text>
  );
};

/** Tilted label sticker (e.g. "দিলদরিয়া!") — pops with overshoot, 2 sparkles. */
export const Sticker: React.FC<{ x: number; y: number; f: number; start: number; text: string; rot?: number; dur?: number }> = ({ x, y, f, start, text, rot = -5, dur = 60 }) => {
  const lf = f - start;
  if (lf < 0 || lf > dur) return null;
  const k = pop(lf, OVER), out = interpolate(lf, [dur - 6, dur], [1, 0], clamp);
  const w = 28 + text.length * 17;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`} opacity={out}>
      <rect x={-w / 2} y={-26} width={w} height={46} rx={7} fill={C2.panel} stroke={C2.gold} strokeWidth={2.5} />
      <text y={8} textAnchor="middle" fontFamily="NSB" fontWeight={800} fontSize={28} fill={C2.gold}>{text}</text>
      <Sparkle x={w / 2 + 4} y={-24} f={lf} size={11} />
      <Sparkle x={-w / 2 - 2} y={20} f={lf} start={8} size={9} />
    </g>
  );
};

// ───────────── chips (HTML-space chips live in chrome.tsx; these are SVG versions for in-scene use) ─────────────
/** Small speaker/name chip above a head. */
export const NameTag: React.FC<{ x: number; y: number; text: string; f: number; start?: number }> = ({ x, y, text, f, start = 0 }) => {
  const k = pop(f - start);
  const w = 26 + text.length * 14;
  return (
    <g transform={`translate(${x},${y}) scale(${k})`} opacity={Math.min(1, k)}>
      <rect x={-w / 2} y={-15} width={w} height={30} rx={6} fill={C2.panel} />
      <text y={7} textAnchor="middle" fontFamily="Hind" fontWeight={700} fontSize={18} fill="#fff">{text}</text>
    </g>
  );
};

/** ◀◀ REWIND / ▶▶ FAST FORWARD chip (top-left under the watermark). Shown 0.4–0.6 s. */
export const ModeChip: React.FC<{ dir: 'rewind' | 'ff'; label: string; f: number; start: number; dur?: number; x?: number; y?: number }> = ({ dir, label, f, start, dur = 15, x = 30, y = 112 }) => {
  const lf = f - start;
  if (lf < 0 || lf > dur) return null;
  const s = dir === 'rewind' ? -1 : 1;
  const tri = (ox: number) => <path d={`M${ox + 8 * s} -7 L${ox - 6 * s} 0 L${ox + 8 * s} 7Z`} fill="#fff" />;
  return (
    <g transform={`translate(${x},${y})`} opacity={lf % 6 < 5 ? 1 : 0.6}>
      {tri(8)}{tri(22)}
      <text x={36} y={6} fontFamily="Hind" fontWeight={700} fontSize={17} fill="#fff" letterSpacing={1}>{label}</text>
    </g>
  );
};

// ───────────── speaker zoom ─────────────
/**
 * SpeakerCam — automatically zooms toward whoever is speaking.
 *  • windows: [{ s, e, x, y }] absolute seconds + the point to focus on (usually the speaker's face, design px)
 *  • while a window is active the camera eases (0.3 s) to scale `zoom` (default 1.3) and slides the focus point toward screen centre
 *  • between windows it eases back to 1.0, so the wide shot returns when nobody is talking
 * Use instead of <Cam> in dialogue scenes: <Stage push={0}><SpeakerCam t={t} windows={...}>…</SpeakerCam></Stage>
 */
export const SpeakerCam: React.FC<{ t: number; windows: { s: number; e: number; x: number; y: number }[]; zoom?: number; ease?: number; drift?: number; children: React.ReactNode }> = ({
  t, windows, zoom = 1.3, ease = 0.3, drift = 0.03, children,
}) => {
  let best = { w: 0, x: 270, y: 480 };
  for (const w of windows) {
    const k = interpolate(t, [w.s - ease * 0.5, w.s + ease * 0.5, w.e - 0.05, w.e + ease], [0, 1, 1, 0], clamp);
    if (k > best.w) best = { w: k, x: w.x, y: w.y };
  }
  const p = Easing.inOut(Easing.cubic)(best.w);
  const s = 1 + (zoom - 1) * p + drift * (t % 1000) * 0; // drift handled by Stage push if wanted
  const k = 0.55 * p;
  const cx = best.x + (270 - best.x) * k, cy = best.y + (470 - best.y) * k;
  return <g transform={`translate(${cx},${cy}) scale(${s}) translate(${-best.x},${-best.y})`}>{children}</g>;
};
