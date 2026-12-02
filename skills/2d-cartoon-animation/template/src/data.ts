import rms from './rms.json';
export const RMS: number[] = rms as number[];
export const TOTAL = 59.0;   // voice duration + ~1.5 s

// captions: s/e in seconds (voice-aligned), text uses {red} for key words, \n for line break
export type Cap = { s: number; e: number; t: string; who?: string };
export const CAPS: Cap[] = [
  { s: 0.10, e: 1.77, t: 'তানভীর সারা {রাত} পড়ত।' },
  { s: 2.38, e: 3.96, t: 'তার স্বপ্ন ছিল {বিসিএস}।' },
  { s: 4.64, e: 7.13, t: 'বন্ধু শুভকে একদিন\n{চায়ের দোকানে} বলল,' },
  { s: 7.63, e: 9.88, t: '“{কাউকে} বলিস না,\nআমি বিসিএস দিচ্ছি।”', who: 'তানভীর' },
  { s: 10.48, e: 11.73, t: 'শুভ হেসে বলল,' },
  { s: 12.00, e: 13.81, t: '“আরে, আমি {কাউকে}\nবলব না।”', who: 'শুভ' },
  { s: 14.50, e: 16.86, t: 'তিন দিন পরে পাড়ার {চাচা}\nজিজ্ঞেস করলেন,' },
  { s: 17.36, e: 19.50, t: '“শুনলাম তুমি নাকি\n{বিসিএস} দিচ্ছ?”', who: 'চাচা' },
  { s: 20.20, e: 22.88, t: 'আত্মীয়রা বলল,\n“ভালো, {দেখি} কী হয়।”' },
  { s: 23.42, e: 25.81, t: 'বন্ধুরা {ঠাট্টা} করল,\n“তুই পারবি?”' },
  { s: 26.42, e: 29.56, t: 'তানভীর পড়তে বসলেই মনে হতো\n{সবাই} তাকিয়ে আছে।' },
  { s: 30.24, e: 30.92, t: '{চাপ} বাড়ল,' },
  { s: 31.58, e: 32.33, t: '{মনোযোগ} কমল।' },
  { s: 33.00, e: 34.32, t: 'পরীক্ষা শেষে {ফল} এল।' },
  { s: 35.02, e: 35.59, t: 'সে {পারেনি}।' },
  { s: 36.30, e: 36.98, t: 'সবাই বলল,' },
  { s: 37.58, e: 38.53, t: '“আমরা তো {জানতামই}।”' },
  { s: 39.20, e: 41.20, t: 'পরের বার তানভীর\n{কাউকে} কিছু বলেনি।' },
  { s: 41.88, e: 43.63, t: 'এক বছর {চুপচাপ} পড়ল।' },
  { s: 44.34, e: 47.53, t: 'ফল যেদিন এল, সেদিনই সে\nবাবার হাতে {রেজাল্ট} দিল।' },
  { s: 48.23, e: 49.25, t: '{শিক্ষাটা} সহজ।' },
  { s: 49.72, e: 52.61, t: 'স্বপ্ন নিয়ে তাড়াহুড়ো করে\nসবাইকে বলার {দরকার নেই}।' },
  { s: 53.28, e: 55.39, t: '{কাজ} আগে, {ঘোষণা} পরে।' },
];

export const SPEAK: Record<string, [number, number][]> = {
  tanvir: [[7.63, 9.88]],
  shuvo: [[12.0, 13.81]],
  chacha: [[17.36, 19.5]],
};

export const SCENE_TAGS: { s: number; e: number; tag: string }[] = [
  { s: 0, e: 4.3, tag: 'রাতের পড়া' },
  { s: 4.3, e: 14.1, tag: 'চায়ের দোকান' },
  { s: 14.1, e: 20.0, tag: 'তিন দিন পরে' },
  { s: 20.0, e: 23.2, tag: 'আত্মীয়রা' },
  { s: 23.2, e: 26.1, tag: 'বন্ধুরা' },
  { s: 26.1, e: 31.3, tag: 'পড়ার ঘর' },
  { s: 38.9, e: 44.1, tag: 'এক বছর পরে' },
  { s: 44.1, e: 48.0, tag: 'রেজাল্টের দিন' },
];

/** sound effects: [file in public/sfx without .wav, start second, volume] */
export const SFX: [string, number, number][] = [
  ['stamp', 35.0, 0.55],
  ['pop', 33.05, 0.35], ['pop', 2.45, 0.3], ['pop', 53.2, 0.3], ['pop', 54.55, 0.3],
];

// ───────── v2 additions (reference-video style) ─────────
/** Hook banner: shown at the very start (reference: 0.0–4.2 s). Text must come from the SRT's own first lines or a user-supplied title; never invent claims. Set to null for none. */
export const HOOK: { s: number; e: number; text: string } | null = null;
// example: { s: 0.0, e: 4.2, text: 'ধার দেয়নি যে বন্ধু,\nসে-ই এখন দেয় সব বিল!' }

/** Transitions at scene boundaries. `at` = absolute second of the cut. */
export type TransType = 'cut' | 'dissolve' | 'flash' | 'blur' | 'glitch' | 'garland' | 'fadeblack';
export const TRANS: { at: number; type: TransType; dur?: number }[] = [];
// reference values: dissolve 0.20 s · flash 0.25 s · blur 0.30 s · glitch 0.40 s · garland 0.30 s · fadeblack 1.0 s

/** End card (reference 109.5 s →). null = no end card. */
export const END: { s: number; line1: string; box: string; comment: string; channel: string; tagline: string; follow: string } | null = null;
// example: { s: 109.5, line1: 'আপনার বন্ধুদের মধ্যে কি,\nএকজন শাকিল আছে?', box: 'বিল এলে সে কী করে?', comment: 'কমেন্টে লিখুন', channel: 'CHANGE_ME', tagline: 'গল্পের শিক্ষা, জীবনের গল্প', follow: 'ফলো করুন' }

/** Background music. Generated procedurally by `node gen-sfx.mjs <mood> <seconds>` (no copyright). To use your own royalty-free track, put it at public/music.mp3 and set file: 'music.mp3'.
 *  mood: 'warm' (nostalgic / everyday life) · 'dramatic' (conflict, loss, tension) · 'upbeat' (comedy, fun, quick tips) · 'inspire' (motivation, success, lesson at the end)
 *  volume: base level 0–1 (default 0.14 ≈ 20–25 dB under the voice). The music automatically ducks while the voice is speaking. */
export const MUSIC: { mood: 'warm' | 'dramatic' | 'upbeat' | 'inspire'; volume: number; file?: string } = { mood: 'warm', volume: 0.14 };
