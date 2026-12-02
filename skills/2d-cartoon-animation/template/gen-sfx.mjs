import fs from 'fs';
fs.mkdirSync('public/sfx',{recursive:true});
const SR=44100;
function wav(name,samples){const n=samples.length;const b=Buffer.alloc(44+n*2);
 b.write('RIFF',0);b.writeUInt32LE(36+n*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);
 b.writeUInt32LE(SR,24);b.writeUInt32LE(SR*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);
 for(let i=0;i<n;i++){b.writeInt16LE(Math.max(-1,Math.min(1,samples[i]))*32767|0,44+i*2);} fs.writeFileSync('public/sfx/'+name+'.wav',b);}
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647*2-1;};
// tick: short soft blip
{const n=SR*0.07|0;const s=new Float32Array(n);for(let i=0;i<n;i++){const t=i/SR;s[i]=Math.sin(2*Math.PI*1400*t)*Math.exp(-t*60)*0.5;}wav('tick',s);}
// pop: pitch drop
{const n=SR*0.18|0;const s=new Float32Array(n);let ph=0;for(let i=0;i<n;i++){const t=i/SR;const f=520*Math.exp(-t*14)+120;ph+=2*Math.PI*f/SR;s[i]=Math.sin(ph)*Math.exp(-t*22)*0.7;}wav('pop',s);}
// stamp: thud + click
{const n=SR*0.5|0;const s=new Float32Array(n);let ph=0;for(let i=0;i<n;i++){const t=i/SR;const f=95*Math.exp(-t*6)+45;ph+=2*Math.PI*f/SR;s[i]=Math.sin(ph)*Math.exp(-t*9)*0.9+rnd()*Math.exp(-t*90)*0.5;}wav('stamp',s);}
// printer: rapid noise bursts
{const n=SR*1.3|0;const s=new Float32Array(n);for(let i=0;i<n;i++){const t=i/SR;const g=(Math.floor(t*38)%2===0)?1:0.25;const env=Math.min(1,t*20)*Math.min(1,(1.3-t)*12);s[i]=rnd()*0.35*g*env+Math.sin(2*Math.PI*(900+60*Math.sin(t*38*6.28))*t)*0.06*env;}wav('printer',s);}
// whoosh: filtered noise swell
{const n=SR*0.35|0;const s=new Float32Array(n);let lp=0;for(let i=0;i<n;i++){const t=i/SR;const a=0.05+0.4*Math.sin(Math.PI*t/0.35);lp+=a*(rnd()-lp);s[i]=lp*Math.sin(Math.PI*t/0.35)*1.2;}wav('whoosh',s);}
// pad: warm ambient, 66 s
{const dur=66;const n=SR*dur|0;const s=new Float32Array(n);const notes=[110,164.81,220,277.18];for(let i=0;i<n;i++){const t=i/SR;let v=0;notes.forEach((f,k)=>{v+=Math.sin(2*Math.PI*f*t+Math.sin(t*0.3+k))*0.12+Math.sin(2*Math.PI*f*1.003*t)*0.08;});const lfo=0.75+0.25*Math.sin(2*Math.PI*t/9);const fade=Math.min(1,t/3)*Math.min(1,(dur-t)/3);s[i]=v*lfo*fade*0.5;}wav('pad',s);}

// ───────────── background music (procedural, royalty-free) ─────────────
// usage: node gen-sfx.mjs <mood> <seconds>   mood = warm | dramatic | upbeat | inspire
{
  const mood = process.argv[2] || 'warm', secs = Number(process.argv[3]) || 150;
  const P = {
    warm:     { bpm: 72,  ch: [[57,60,64],[53,57,60],[60,64,67],[55,59,62]], arp: [0,1,2,1,0,1,2,1], pad: 0.5, pluck: 0.55, bass: 0.6, shaker: 0 },
    dramatic: { bpm: 58,  ch: [[57,60,64],[53,57,60],[50,53,57],[52,56,59]], arp: [0,2,1,2,0,2,1,2], pad: 0.7, pluck: 0.35, bass: 0.8, shaker: 0 },
    upbeat:   { bpm: 104, ch: [[60,64,67],[55,59,62],[57,60,64],[53,57,60]], arp: [0,1,2,1,2,1,0,1], pad: 0.3, pluck: 0.7, bass: 0.7, shaker: 0.35 },
    inspire:  { bpm: 84,  ch: [[60,64,67],[57,60,64],[53,57,60],[55,59,62]], arp: [0,1,2,1,0,1,2,2], pad: 0.7, pluck: 0.5, bass: 0.6, shaker: 0.12 },
  }[mood] || null;
  if (P) {
    const n = SR * secs | 0, out = new Float32Array(n), beat = 60 / P.bpm;
    const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
    const add = (t0, dur, f, amp, kind) => {
      const i0 = t0 * SR | 0, len = dur * SR | 0;
      for (let i = 0; i < len && i0 + i < n; i++) {
        const t = i / SR; let env, v;
        if (kind === 'pad') { env = Math.min(1, t / 0.9) * Math.min(1, (dur - t) / 0.9); v = Math.sin(2*Math.PI*f*t) + 0.5*Math.sin(2*Math.PI*f*1.004*t) + 0.25*Math.sin(2*Math.PI*f*2*t); }
        else if (kind === 'bass') { env = Math.exp(-t * 2.2) * Math.min(1, t / 0.02); v = Math.sin(2*Math.PI*f*t) + 0.3*Math.sin(2*Math.PI*f*2*t); }
        else { env = Math.exp(-t * 5.5) * Math.min(1, t / 0.004); v = Math.sin(2*Math.PI*f*t) + 0.45*Math.sin(2*Math.PI*f*2*t) * Math.exp(-t * 9) + 0.2*Math.sin(2*Math.PI*f*3*t) * Math.exp(-t * 14); }
        out[i0 + i] += v * env * amp;
      }
    };
    const bars = Math.ceil(secs / (beat * 4));
    for (let b = 0; b < bars; b++) {
      const ch = P.ch[b % 4], t0 = b * beat * 4;
      ch.forEach((m) => add(t0, beat * 4, hz(m), 0.05 * P.pad, 'pad'));
      add(t0, beat * 2, hz(ch[0] - 24), 0.16 * P.bass, 'bass');
      add(t0 + beat * 2, beat * 2, hz(ch[0] - 24), 0.12 * P.bass, 'bass');
      for (let k = 0; k < 8; k++) {
        const m = ch[P.arp[k]] + (k % 4 === 3 ? 12 : 0);
        if (mood === 'dramatic' && k % 2) continue;
        add(t0 + k * beat / 2, beat, hz(m + 12), 0.09 * P.pluck, 'pluck');
      }
      if (P.shaker) for (let k = 0; k < 8; k++) { const i0 = (t0 + k * beat / 2 + (k % 2 ? 0 : 0)) * SR | 0; for (let i = 0; i < SR * 0.04 && i0 + i < n; i++) out[i0 + i] += rnd() * Math.exp(-i / SR * 90) * 0.05 * P.shaker * (k % 2 ? 1 : 0.6); }
    }
    // simple echo (dotted-eighth) for space
    const d = (beat * 0.75 * SR) | 0; for (let i = d; i < n; i++) out[i] += out[i - d] * 0.28;
    let pk = 0; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(out[i]));
    for (let i = 0; i < n; i++) { const t = i / SR; out[i] = out[i] / (pk || 1) * 0.6 * Math.min(1, t / 2) * Math.min(1, (secs - t) / 3); }
    wav('music', out);
    console.log('music:', mood, secs + 's -> public/sfx/music.wav');
  }
}
