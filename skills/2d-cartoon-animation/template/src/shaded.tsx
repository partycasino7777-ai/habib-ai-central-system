import React from 'react';

/**
 * ShadedBust — outline-FREE character used for medium / close shots (reference look).
 * Rules measured from the reference video:
 *  • no black outline; shape separation comes from tone only
 *  • light comes from the upper-left: a darker skin-tone overlay (≈34% opacity) on the right side of face and neck
 *  • a soft shadow under the chin on the neck, and under the collar on the chest
 *  • shirt has 2–3 long fold shapes (darker, 18–25% opacity) + one lighter highlight panel on the left shoulder
 *  • eyes: white almond + dark iris that LOOKS toward the speaker/object (look=[dx,dy] in −1…1); thick brows; tiny nose line
 *  • plaid shirt = dark base + thin gold grid at ~55% opacity, buttons = small white dots
 * Coordinates: local (0,0) = base of neck. Head centre ≈ (0,−110). Torso extends down to y=+170 (crop by scene).
 */
export type BustProps = {
  id: string;                 // unique per instance (pattern / clip ids)
  x: number; y: number; s?: number; flip?: boolean; rot?: number;
  skin: string; skinDark?: string;
  hair: string; hairStyle?: 'crop' | 'spiky' | 'bald' | 'headscarf' | 'side';
  shirt: string; shirtDark?: string; shirtLight?: string;
  pattern?: 'plain' | 'plaid' | 'hoodie' | 'saree';
  scarf?: string;             // headscarf / dupatta colour
  look?: [number, number];    // eye direction
  mouth?: 'closed' | 'open' | 'o' | 'smile' | 'smirk' | 'sad';
  brow?: 'neutral' | 'raised' | 'worried' | 'angry';
  blink?: boolean;
  mustache?: boolean; beard?: boolean; glasses?: boolean;
  hairGrey?: boolean;
  /** arms: wrist target in local coords (0,0 = neck base; shoulders ≈ (±92, 24)). Elbow is solved automatically. */
  armL?: ArmP; armR?: ArmP;
  /** legs: 'stand' shows pants + shoes below the torso, 'sit' shows foreshortened thighs + lower legs. 'none' = bust only. */
  legs?: 'none' | 'stand' | 'sit'; pants?: string; shoe?: string;
  /** outfit: 'shirt' (default) or 'suit' (jacket = `shirt` colour, white shirt V, lapels, `tie` colour). */
  outfit?: 'shirt' | 'suit'; tie?: string;
};

export type ArmP = { hand: [number, number]; pose?: 'grip' | 'open' | 'mitt'; item?: React.ReactNode };

/** two-bone IK: returns elbow point for shoulder S, wrist H */
const solveElbow = (S: [number, number], H: [number, number], side: 1 | -1, L1 = 86, L2 = 82): [number, number] => {
  let dx = H[0] - S[0], dy = H[1] - S[1];
  let d = Math.hypot(dx, dy) || 1;
  const maxd = L1 + L2 - 2;
  if (d > maxd) { dx *= maxd / d; dy *= maxd / d; d = maxd; }
  const ux = dx / d, uy = dy / d;
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const c1: [number, number] = [S[0] + ux * a - uy * h, S[1] + uy * a + ux * h];
  const c2: [number, number] = [S[0] + ux * a + uy * h, S[1] + uy * a - ux * h];
  const score = (p: [number, number]) => p[1] * 0.6 + side * p[0] * 0.8; // prefer elbow down and outward
  return score(c1) > score(c2) ? c1 : c2;
};

const mix = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `#${[f(r), f(g), f(b)].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
};

export const ShadedBust: React.FC<BustProps> = ({
  id, x, y, s = 1, flip, rot = 0, skin, skinDark, hair, hairStyle = 'crop', shirt, shirtDark, shirtLight, pattern = 'plain', scarf,
  look = [0, 0], mouth = 'closed', brow = 'neutral', blink, mustache, beard, glasses, hairGrey,
  armL, armR, legs = 'none', pants = '#2A3550', shoe = '#1f1a17', outfit = 'shirt', tie = '#B3262B',
}) => {
  const suit = outfit === 'suit';
  const pantsD = mix(pants, 0.72);
  const arm = (a: ArmP | undefined, side: 1 | -1) => {
    if (!a) return null;
    const S: [number, number] = [side * 90, 26];
    const E = solveElbow(S, a.hand, side);
    const ang = Math.atan2(a.hand[1] - E[1], a.hand[0] - E[0]) * 180 / Math.PI + 90;
    const line = `${S[0]},${S[1]} ${E[0]},${E[1]} ${a.hand[0]},${a.hand[1]}`;
    return (
      <g key={side}>
        <polyline points={line} fill="none" stroke={shd} strokeWidth={44} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={line} fill="none" stroke={pattern === 'plaid' ? `url(#${id}-plaid)` : shirt} strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={`${E[0] + side * 7},${E[1]} ${a.hand[0] + side * 6},${a.hand[1]}`} fill="none" stroke={shd} strokeWidth={9} strokeLinecap="round" opacity={0.3} />
        {a.pose === 'mitt' ? <><circle cx={a.hand[0]} cy={a.hand[1]} r={15} fill={skin} /><path d={`M${a.hand[0] + 4} ${a.hand[1] - 12} Q${a.hand[0] + 16} ${a.hand[1]} ${a.hand[0] + 4} ${a.hand[1] + 13}Z`} fill={sd} opacity={0.35} /></> : <Hand x={a.hand[0]} y={a.hand[1]} s={0.72} rot={ang} flip={side === -1} skin={skin} skinDark={sd} pose={a.pose ?? 'grip'}>{a.item}</Hand>}
      </g>
    );
  };
  const legsEl = legs === 'none' ? null : legs === 'stand' ? (
    <g>
      <rect x={-60} y={140} width={56} height={280} rx={24} fill={pants} /><rect x={4} y={140} width={56} height={280} rx={24} fill={pants} />
      <rect x={16} y={150} width={42} height={270} rx={20} fill={pantsD} opacity={0.35} />
      <ellipse cx={-36} cy={428} rx={38} ry={14} fill={shoe} /><ellipse cx={36} cy={428} rx={38} ry={14} fill={shoe} />
    </g>
  ) : (
    <g>
      <rect x={-84} y={140} width={168} height={74} rx={34} fill={pants} />
      <rect x={-70} y={200} width={50} height={170} rx={22} fill={pants} /><rect x={20} y={200} width={50} height={170} rx={22} fill={pants} />
      <rect x={30} y={205} width={36} height={160} rx={16} fill={pantsD} opacity={0.3} />
      <ellipse cx={-48} cy={380} rx={38} ry={14} fill={shoe} /><ellipse cx={48} cy={380} rx={38} ry={14} fill={shoe} />
    </g>
  );
  const sd = skinDark ?? mix(skin, 0.72);
  const shd = shirtDark ?? mix(shirt, 0.72);
  const shl = shirtLight ?? mix(shirt, 1.18);
  const ex = look[0] * 3.2, ey = look[1] * 2;
  const eye = (cx: number) => blink ? (
    <path d={`M${cx - 10} -112 Q${cx} -106 ${cx + 10} -112`} stroke="#1b110b" strokeWidth={3} fill="none" strokeLinecap="round" />
  ) : (
    <g>
      <path d={`M${cx - 11} -112 Q${cx} -124 ${cx + 11} -112 Q${cx} -102 ${cx - 11} -112Z`} fill="#fff" />
      <circle cx={cx + ex} cy={-112 + ey} r={5} fill="#1b110b" />
      <circle cx={cx + ex + 1.6} cy={-113.6 + ey} r={1.4} fill="#fff" />
      <path d={`M${cx - 11} -112 Q${cx} -124 ${cx + 11} -112`} stroke={mix(skin, 0.45)} strokeWidth={2.2} fill="none" />
    </g>
  );
  const browY = brow === 'raised' ? -20 : 0;
  const brows = (cx: number, dir: number) => {
    const a = brow === 'worried' ? (dir === -1 ? 4 : -4) : brow === 'angry' ? (dir === -1 ? -5 : 5) : 0;
    return <path d={`M${cx - 12} ${-130 + browY + a * dir * -0.4} Q${cx} ${-137 + browY} ${cx + 12} ${-130 + browY - a * dir * -0.4}`} stroke={hairGrey ? '#8d8d8d' : '#1b110b'} strokeWidth={4.5} strokeLinecap="round" fill="none" />;
  };
  const mouthEl = {
    closed: <path d="M-12 -70 Q0 -66 12 -70" stroke="#3b1a14" strokeWidth={3.2} fill="none" strokeLinecap="round" />,
    smile: <path d="M-16 -74 Q0 -56 16 -74" stroke="#3b1a14" strokeWidth={3.4} fill="#fff" strokeLinecap="round" />,
    smirk: <path d="M-14 -70 Q2 -68 16 -78" stroke="#3b1a14" strokeWidth={3.2} fill="none" strokeLinecap="round" />,
    open: <path d="M-13 -74 Q0 -56 13 -74 Q0 -70 -13 -74Z" fill="#4a1a14" stroke="#3b1a14" strokeWidth={2} />,
    o: <ellipse cx={0} cy={-68} rx={7} ry={9} fill="#4a1a14" />,
    sad: <path d="M-12 -66 Q0 -74 12 -66" stroke="#3b1a14" strokeWidth={3.2} fill="none" strokeLinecap="round" />,
  }[mouth];

  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`}>
      <defs>
        <clipPath id={`${id}-head`}><ellipse cx={0} cy={-110} rx={54} ry={62} /></clipPath>
        <clipPath id={`${id}-neck`}><rect x={-18} y={-62} width={36} height={50} rx={10} /></clipPath>
        <clipPath id={`${id}-torso`}><path d="M-112 175 Q-118 20 -62 -20 L-20 -34 L20 -34 L62 -20 Q118 20 112 175Z" /></clipPath>
        <pattern id={`${id}-plaid`} width={22} height={22} patternUnits="userSpaceOnUse">
          <rect width={22} height={22} fill={shirt} />
          <path d="M0 11 H22 M11 0 V22" stroke="#D9A93A" strokeWidth={1.6} opacity={0.55} />
          <path d="M0 0 H22 M0 0 V22" stroke="#00000055" strokeWidth={2.2} />
        </pattern>
        <linearGradient id={`${id}-sh`} x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.28" /></linearGradient>
      </defs>

      {legsEl}
      {/* torso */}
      <g clipPath={`url(#${id}-torso)`}>
        <rect x={-120} y={-40} width={240} height={220} fill={pattern === 'plaid' ? `url(#${id}-plaid)` : shirt} />
        <rect x={-120} y={-40} width={240} height={220} fill={`url(#${id}-sh)`} />
        <path d="M-112 -20 Q-70 10 -60 175 L-112 175Z" fill={shl} opacity={0.22} />
        <path d="M30 -10 Q58 40 52 175 L84 175 Q86 50 60 -10Z" fill={shd} opacity={0.24} />
        <path d="M-30 40 Q-20 100 -26 175 L-6 175 Q-4 100 -14 40Z" fill={shd} opacity={0.16} />
        {pattern === 'hoodie' && <path d="M-34 -34 Q0 20 34 -34 L22 -34 Q0 -2 -22 -34Z" fill="#ffffffcc" />}
        {pattern !== 'hoodie' && pattern !== 'saree' && [10, 52, 94].map((by) => <circle key={by} cx={0} cy={by} r={2.6} fill="#fff" opacity={0.9} />)}
        <path d="M-40 -34 Q0 22 40 -34" fill="#00000022" />{/* chest shadow under collar */}
      </g>
      {suit && (
        <g>
          <path d="M-26 -36 L26 -36 L2 118 L-2 118Z" fill="#F4F1EA" />
          <path d="M-26 -36 L-64 -8 L-14 120 L-4 118 L-24 -4Z" fill={shd} />{/* left lapel */}
          <path d="M26 -36 L64 -8 L14 120 L4 118 L24 -4Z" fill={shd} opacity={0.9} />{/* right lapel */}
          <path d="M-26 -36 L-4 -14 L-30 -22Z" fill="#fff" /><path d="M26 -36 L4 -14 L30 -22Z" fill="#fff" />
          <path d="M-8 -22 L8 -22 L11 -6 L-11 -6Z" fill={tie} /><path d="M-9 -6 L9 -6 L14 92 L0 108 L-14 92Z" fill={tie} />
          <path d="M-9 -6 L9 -6 L10 14 L-10 14Z" fill="#00000030" />
          <path d="M-56 70 Q-40 74 -24 70" stroke="#00000030" strokeWidth={3} fill="none" />{/* pocket */}
        </g>
      )}
      {/* collar */}
      {pattern !== 'hoodie' && pattern !== 'saree' && !suit && (
        <>
          <path d="M-20 -36 L-4 -14 L-34 -22Z" fill={shd} /><path d="M20 -36 L4 -14 L34 -22Z" fill={shd} />
          <path d="M-18 -32 Q0 -18 18 -32" stroke="#E9C46A" strokeWidth={2.6} fill="none" opacity={0.9} />
        </>
      )}
      {/* neck */}
      <rect x={-18} y={-62} width={36} height={50} rx={10} fill={skin} />
      <g clipPath={`url(#${id}-neck)`}>
        <ellipse cx={4} cy={-60} rx={30} ry={16} fill={sd} opacity={0.6} />{/* chin shadow */}
        <rect x={4} y={-62} width={16} height={50} fill={sd} opacity={0.3} />
      </g>
      {/* ears */}
      <circle cx={-54} cy={-104} r={11} fill={sd} /><circle cx={54} cy={-104} r={11} fill={skin} />
      {/* head */}
      <ellipse cx={0} cy={-110} rx={54} ry={62} fill={skin} />
      <g clipPath={`url(#${id}-head)`}>
        <path d="M18 -176 Q62 -130 30 -52 L60 -52 L60 -180Z" fill={sd} opacity={0.34} />{/* cel shade, right side */}
        <ellipse cx={-22} cy={-96} rx={14} ry={9} fill="#ffffff" opacity={0.07} />
      </g>
      {/* hair */}
      {hairStyle === 'crop' && <path d="M-58 -118 Q-60 -176 0 -176 Q60 -176 58 -118 Q40 -150 -4 -148 Q-40 -146 -58 -118Z" fill={hair} />}
      {hairStyle === 'side' && <><path d="M-58 -116 Q-64 -180 6 -180 Q64 -178 58 -118 Q46 -142 18 -152 Q-18 -140 -58 -116Z" fill={hair} /><path d="M-8 -176 Q4 -160 20 -152" stroke={mix(hair, 1.6)} strokeWidth={2.5} fill="none" opacity={0.5} /></>}
      {hairStyle === 'spiky' && <path d="M-56 -122 L-52 -158 L-36 -146 L-30 -176 L-14 -156 L0 -182 L14 -156 L30 -176 L36 -146 L52 -158 L56 -122 Q30 -146 0 -146 Q-30 -146 -56 -122Z" fill={hair} />}
      {hairStyle === 'headscarf' && (
        <>
          <path d={`M-70 -60 Q-82 -170 0 -184 Q82 -170 70 -60 Q60 -120 0 -132 Q-60 -120 -70 -60Z`} fill={scarf ?? '#2C6B5B'} />
          <path d="M-70 -60 Q-84 -20 -60 20 L-40 -30Z" fill={scarf ?? '#2C6B5B'} opacity={0.9} />
          <path d="M40 -150 Q70 -110 62 -60" stroke="#00000033" strokeWidth={6} fill="none" />
        </>
      )}
      {/* face features */}
      {brows(-22, -1)}{brows(22, 1)}
      {eye(-22)}{eye(22)}
      <path d="M2 -104 Q8 -90 0 -86" stroke={sd} strokeWidth={3} fill="none" strokeLinecap="round" />
      {mustache && <path d="M-16 -80 Q-8 -88 0 -82 Q8 -88 16 -80 Q8 -76 0 -78 Q-8 -76 -16 -80Z" fill={hairGrey ? '#8d8d8d' : '#1b110b'} />}
      {beard && <path d="M-34 -78 Q-30 -40 0 -36 Q30 -40 34 -78 Q20 -62 0 -62 Q-20 -62 -34 -78Z" fill={hairGrey ? '#bdbdbd' : '#1b110b'} opacity={0.92} />}
      {mouthEl}
      <ellipse cx={-36} cy={-88} rx={9} ry={6} fill="#d9534f" opacity={0.13} /><ellipse cx={36} cy={-88} rx={9} ry={6} fill="#d9534f" opacity={0.1} />
      {arm(armL, -1)}{arm(armR, 1)}
      {glasses && <g stroke="#5A3418" strokeWidth={3.4} fill="#ffffff" fillOpacity={0.12}><circle cx={-22} cy={-112} r={18} /><circle cx={22} cy={-112} r={18} /><path d="M-4 -112 H4" /></g>}
    </g>
  );
};

/**
 * Hand — outline-free hand for holding props (pill strip, wallet, phone, bill, glass).
 * (0,0) = wrist. Palm points up (−y). Rotate with `rot`; put the prop as a child, it is drawn BEHIND the fingers
 * so it looks held. Use `fist` for gripping, `open` for the "wait / stop" palm-up gesture seen in the reference.
 */
export const Hand: React.FC<{ x: number; y: number; s?: number; rot?: number; flip?: boolean; skin: string; skinDark?: string; pose?: 'grip' | 'open'; sleeve?: string; children?: React.ReactNode }> = ({
  x, y, s = 1, rot = 0, flip, skin, skinDark, pose = 'grip', sleeve, children,
}) => {
  const sd = skinDark ?? mix(skin, 0.74);
  const fingers = pose === 'open'
    ? [[-24, -62, -10], [-9, -78, -3], [8, -80, 2], [24, -66, 9]]
    : [[-24, -46, -4], [-9, -50, -2], [8, -50, 2], [24, -44, 4]];
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`}>
      {sleeve && <rect x={-34} y={-4} width={68} height={60} rx={16} fill={sleeve} />}
      <rect x={-27} y={-52} width={54} height={56} rx={22} fill={skin} />
      <path d="M10 -50 Q30 -30 22 4 L27 4 L27 -40Z" fill={sd} opacity={0.35} />
      {children}
      {fingers.map(([fx, fy, r], i) => (
        <rect key={i} x={fx - 8} y={fy} width={16} height={-fy - 22} rx={8} fill={skin} transform={`rotate(${r} ${fx} -52)`} />
      ))}
      <ellipse cx={-30} cy={-24} rx={10} ry={22} fill={skin} transform="rotate(-24 -30 -24)" />
    </g>
  );
};
