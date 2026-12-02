import React from 'react';
import { ShadedBust, BustProps } from './shaded';

/**
 * CHARACTER BIBLE — locked looks. Always use these presets; never re-invent colours per scene.
 * Reference sheet (user-approved): full-body, outline-free, round "mitt" hands when arms hang down,
 * soft cel shading, shoes visible.
 *   young  = light-blue collared shirt, cream trousers, dark-brown shoes, black side-swept hair, clean-shaven
 *   elder  = navy suit, white shirt, red tie, round brown glasses, grey hair, grey moustache, black shoes
 * Add more characters here (same format) — one entry per person, used in every scene of the story.
 */
export const CHAR = {
  young:  { skin: '#C8895A', hair: '#1A1410', hairStyle: 'side',  shirt: '#7FA6CC', pattern: 'plain', pants: '#EFE6D2', shoe: '#3A2418', outfit: 'shirt' },
  elder:  { skin: '#C18A5E', hair: '#A9AEB5', hairStyle: 'side',  shirt: '#1D2B52', pattern: 'plain', pants: '#1D2B52', shoe: '#14110F', outfit: 'suit', tie: '#B3262B', glasses: true, mustache: true, hairGrey: true },
  plaid:  { skin: '#9A6238', hair: '#15110E', hairStyle: 'crop',  shirt: '#1D2236', pattern: 'plaid', pants: '#2F3447', shoe: '#1F1A17', outfit: 'shirt' },
  hoodie: { skin: '#A56B3E', hair: '#17120F', hairStyle: 'spiky', shirt: '#7C8A4A', pattern: 'hoodie', pants: '#2F3447', shoe: '#1F1A17', outfit: 'shirt' },
  mother: { skin: '#B5764A', hair: '#17120F', hairStyle: 'headscarf', scarf: '#2C6B5B', shirt: '#8E2B3A', pattern: 'saree', pants: '#8E2B3A', shoe: '#1F1A17', outfit: 'shirt' },
} satisfies Record<string, Partial<BustProps>>;

export type CharKey = keyof typeof CHAR;

/** <Char who="young" id="y1" x y shot="full" …overrides /> */
export const Char: React.FC<{ who: CharKey; id: string; x: number; shot?: keyof typeof SHOT; y?: number; s?: number } & Partial<BustProps>> = ({ who, id, x, shot = 'medium', y, s, ...rest }) => {
  const sh = SHOT[shot];
  return <ShadedBust id={id} x={x} y={y ?? sh.y} s={s ?? sh.s} legs={sh.legs} {...(CHAR[who] as Partial<BustProps>)} {...(rest as Partial<BustProps>)} skin={(rest.skin ?? CHAR[who].skin) as string} hair={(rest.hair ?? CHAR[who].hair) as string} shirt={(rest.shirt ?? CHAR[who].shirt) as string} />;
};

/**
 * FRAMING — minimum character size (fixes "too zoomed-out" shots). 540×960 design space; neck-base y and scale s.
 * Body units: head top ≈ −176, hips ≈ +150, feet ≈ +428 (standing). So on-screen body height = 604·s.
 *   full   : head-to-shoe, character fills ≥ 70 % of screen height (s 1.14 → 689 px). Use only for entrances, gestures, walking.
 *   medium : head to hips/table, the DEFAULT for dialogue (s 1.35). Arms visible.
 *   close  : head and shoulders + hands (s 2.0) for emotion, reactions, speaker-zoom targets.
 * HARD LIMIT: in any shot with a character, head height must be ≥ 14 % of screen height (≥ 134 px at 960). Never go smaller:
 * if three people don't fit at s≥1.0, show two and cut between them.
 */
export const SHOT = {
  full:   { s: 1.14, y: 392, legs: 'stand' as const },
  medium: { s: 1.35, y: 520, legs: 'none' as const },
  close:  { s: 2.0,  y: 640, legs: 'none' as const },
};

/** x positions for 1, 2, 3 people in a shot (design px) so heads stay large and unclipped */
export const SLOTS = { one: [270], two: [150, 390], three: [95, 270, 445] };

/**
 * ARM presets (wrist targets in character-local coords; shoulders are at (±90, 26)). Use these instead of hand-picking numbers.
 * Hanging arms must be nearly straight (reference look): wrist ≈ (±102, 188), mitt hands.
 */
export const ARM = {
  hangL: { hand: [-102, 188] as [number, number], pose: 'mitt' as const },
  hangR: { hand: [102, 188] as [number, number], pose: 'mitt' as const },
  waveR: { hand: [128, -70] as [number, number], pose: 'open' as const },        // raised hand (greeting / "wait")
  waveL: { hand: [-128, -70] as [number, number], pose: 'open' as const },
  chestR: { hand: [40, 40] as [number, number], pose: 'grip' as const },          // hand on chest
  chestL: { hand: [-40, 40] as [number, number], pose: 'grip' as const },
  holdL: { hand: [-84, 96] as [number, number], pose: 'grip' as const },          // holding a prop at belly height (add item)
  holdR: { hand: [84, 96] as [number, number], pose: 'grip' as const },
  holdUpR: { hand: [96, -6] as [number, number], pose: 'grip' as const },         // showing a prop beside the face
  holdUpL: { hand: [-96, -6] as [number, number], pose: 'grip' as const },
  chinR: { hand: [34, -52] as [number, number], pose: 'grip' as const },          // thinking, hand at chin
  mouthL: { hand: [-26, -66] as [number, number], pose: 'grip' as const },        // hand over mouth (shock / giggle)
  hipL: { hand: [-100, 120] as [number, number], pose: 'mitt' as const },
  hipR: { hand: [100, 120] as [number, number], pose: 'mitt' as const },
};
