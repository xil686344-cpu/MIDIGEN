// audio.js — motore audio reale (INTERPRETAZIONE): voci sintetizzate per genere.
// 808 con glide, kick con click, snare+clap a strati, hat metallici,
// lead supersaw/pluck/soft, stab e pad, master con compressore + riverbero.
// Stesse funzioni per AudioContext (play) e OfflineAudioContext (export WAV).
import { mulberry32 } from '../src/midigen/core.js';

const mf = m => 440 * Math.pow(2, (m - 69) / 12);

function noiseBuffer(ctx, seed = 1234) {
  const len = Math.max(1, Math.floor(ctx.sampleRate));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0), rng = mulberry32(seed);
  for (let i = 0; i < len; i++) d[i] = rng() * 2 - 1;
  return buf;
}
function impulse(ctx, seconds = 1.4, decay = 3.2) {
  const rate = ctx.sampleRate, len = Math.floor(rate * seconds);
  const buf = ctx.createBuffer(2, len, rate), rng = mulberry32(77);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (rng() * 2 - 1) * Math.exp(-decay * i / len);
  }
  return buf;
}
function driveCurve(k = 2.5) {
  const n = 256, c = new Float32Array(n);
  for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; c[i] = Math.tanh(k * x); }
  return c;
}

export function createEngine(ctx) {
  const noiseBuf = noiseBuffer(ctx);
  const master = ctx.createGain(); master.gain.value = 0.9;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -16; comp.knee.value = 20; comp.ratio.value = 4;
  comp.attack.value = 0.004; comp.release.value = 0.18;
  master.connect(comp); comp.connect(ctx.destination);
  const verb = ctx.createConvolver(); verb.buffer = impulse(ctx);
  const wet = ctx.createGain(); wet.gain.value = 0.16;
  verb.connect(wet); wet.connect(master);
  const drive = ctx.createWaveShaper(); drive.curve = driveCurve(2.5);

  let last808 = null; // {f, t} per il glide drill
  const reset = () => { last808 = null; };
  const adsr = (t, peak, a, dur, r) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0011, peak), t + a);
    g.gain.setValueAtTime(Math.max(0.0011, peak), t + Math.max(a, dur));
    g.gain.exponentialRampToValueAtTime(0.001, t + dur + r);
    return g;
  };
  const osc = (type, f) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; return o; };
  const noiseSrc = () => { const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true; return s; };

  // ---------- batteria ----------
  function kick(t, v) {
    const o = osc('sine', 155);
    o.frequency.exponentialRampToValueAtTime(41, t + 0.11);
    const g = adsr(t, 0.95 * v, 0.003, 0.3, 0.06);
    o.connect(g).connect(master); o.start(t); o.stop(t + 0.45);
    const n = noiseSrc(), hp = ctx.createBiquadFilter();
    hp.type = 'highpass'; hp.frequency.value = 4000;
    const ng = adsr(t, 0.22 * v, 0.001, 0.02, 0.01);
    n.connect(hp).connect(ng).connect(master); n.start(t); n.stop(t + 0.1);
  }
  function snare(t, v) {
    const n = noiseSrc(), bp = ctx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = 1900; bp.Q.value = 0.8;
    const g = adsr(t, 0.55 * v, 0.001, 0.16, 0.05);
    n.connect(bp).connect(g).connect(master); n.start(t); n.stop(t + 0.3);
    n.connect(verb);
    const o = osc('triangle', 190);
    const bg = adsr(t, 0.4 * v, 0.001, 0.08, 0.02);
    o.connect(bg).connect(master); o.start(t); o.stop(t + 0.15);
  }
  function clap(t, v) {
    [[0, 0.03, 0.32], [0.013, 0.03, 0.38], [0.027, 0.16, 0.6]].forEach(([dt, dur, gv]) => {
      const n = noiseSrc(), bp = ctx.createBiquadFilter();
      bp.type = 'bandpass'; bp.frequency.value = 1200; bp.Q.value = 1.4;
      const g = adsr(t + dt, gv * v, 0.001, dur, 0.04);
      n.connect(bp).connect(g).connect(master); n.start(t + dt); n.stop(t + dt + dur + 0.1);
      if (dt > 0.02) n.connect(verb);
    });
  }
  function hat(t, v, open = false) {
    const dur = open ? 0.34 : 0.045;
    const n = noiseSrc(), hp = ctx.createBiquadFilter();
    hp.type = 'highpass'; hp.frequency.value = 7800;
    const g = adsr(t, 0.32 * v, 0.001, dur, 0.02);
    n.connect(hp).connect(g).connect(master); n.start(t); n.stop(t + dur + 0.1);
    const o = osc('square', 9200);
    const mg = adsr(t, 0.05 * v, 0.001, dur, 0.015);
    o.connect(mg).connect(master); o.start(t); o.stop(t + dur + 0.08);
  }
  function rim(t, v) {
    const o = osc('square', 1700);
    const g = adsr(t, 0.25 * v, 0.001, 0.03, 0.01);
    o.connect(g).connect(master); o.start(t); o.stop(t + 0.08);
  }
  function shaker(t, v) {
    const n = noiseSrc(), hp = ctx.createBiquadFilter();
    hp.type = 'highpass'; hp.frequency.value = 6000;
    const g = adsr(t, 0.16 * v, 0.002, 0.07, 0.03);
    n.connect(hp).connect(g).connect(master); n.start(t); n.stop(t + 0.15);
  }
  // ---------- basso ----------
  function bass808(t, midi, durSec, v) {
    const f = mf(midi);
    const o = osc('sine', f);
    if (last808 && (t - last808.t) < 0.45) {
      o.frequency.setValueAtTime(Math.max(20, last808.f), t);
      o.frequency.exponentialRampToValueAtTime(Math.max(20, f), t + Math.min(0.09, Math.max(0.02, t - last808.t)));
    } else {
      o.frequency.setValueAtTime(f * 1.08, t);
      o.frequency.exponentialRampToValueAtTime(f, t + 0.03);
    }
    last808 = { f, t };
    const g = adsr(t, 0.85 * v, 0.005, Math.max(0.25, durSec), 0.09);
    o.connect(drive); drive.connect(g); g.connect(master);
    o.start(t); o.stop(t + durSec + 0.3);
  }
  function bassPluck(t, midi, v) {
    const o = osc('triangle', mf(midi));
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1400;
    const g = adsr(t, 0.7 * v, 0.004, 0.2, 0.05);
    o.connect(lp).connect(g).connect(master); o.start(t); o.stop(t + 0.4);
  }
  function bassSub(t, midi, durSec, v) {
    const o = osc('sine', mf(midi));
    const g = adsr(t, 0.8 * v, 0.01, Math.max(0.2, durSec), 0.08);
    o.connect(g).connect(master); o.start(t); o.stop(t + durSec + 0.2);
  }
  // ---------- lead / accordi ----------
  function sawStack(t, midi, durSec, v, cutoff, peak = 0.2, attack = 0.012) {
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = cutoff;
    const g = adsr(t, peak * v, attack, Math.max(attack, durSec), 0.07);
    lp.connect(g).connect(master);
    [-7, 7].forEach(c => {
      const o = osc('sawtooth', mf(midi)); o.detune.value = c;
      o.connect(lp); o.start(t); o.stop(t + durSec + 0.2);
    });
  }
  function leadSaw(t, midi, durSec, v, cutoff = 3200) { sawStack(t, midi, durSec, v, cutoff); }
  function leadPluck(t, midi, v) {
    const o = osc('triangle', mf(midi)), o2 = osc('sine', mf(midi + 12));
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 4500;
    const g = adsr(t, 0.5 * v, 0.004, 0.28, 0.08);
    const g2 = adsr(t, 0.2 * v, 0.004, 0.2, 0.06);
    o.connect(lp).connect(g).connect(master); o.start(t); o.stop(t + 0.5);
    o2.connect(g2).connect(master); o2.start(t); o2.stop(t + 0.4);
  }
  function leadSoft(t, midi, durSec, v) {
    const o = osc('sine', mf(midi)), o2 = osc('triangle', mf(midi + 12));
    const lfo = osc('sine', 5.5), lg = ctx.createGain(); lg.gain.value = 4;
    lfo.connect(lg).connect(o.frequency); lfo.start(t); lfo.stop(t + durSec + 0.2);
    const g = adsr(t, 0.5 * v, 0.03, Math.max(0.1, durSec), 0.1);
    const g2 = adsr(t, 0.12 * v, 0.03, Math.max(0.1, durSec), 0.1);
    o.connect(g).connect(master); o.start(t); o.stop(t + durSec + 0.3);
    o2.connect(g2).connect(master); o2.start(t); o2.stop(t + durSec + 0.3);
    o.connect(verb);
  }
  function strings(t, midi, durSec, v) {
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200;
    const g = adsr(t, 0.16 * v, 0.4, Math.max(0.5, durSec), 0.4);
    lp.connect(g).connect(master);
    [-8, 0, 8].forEach(c => {
      const o = osc('sawtooth', mf(midi)); o.detune.value = c;
      o.connect(lp); o.start(t); o.stop(t + durSec + 0.9);
    });
    lp.connect(verb);
  }
  function stab(t, midi, v, cutoff = 2800) { sawStack(t, midi, 0.14, v * 1.4, cutoff, 0.22, 0.004); }

  // ---------- dispatcher per stile ----------
  function drums(midi, t, v) {
    if (midi === 36) kick(t, v);
    else if (midi === 38) snare(t, v);
    else if (midi === 39) clap(t, v);
    else if (midi === 42) hat(t, v, false);
    else if (midi === 46) hat(t, v, true);
    else if (midi === 37) rim(t, v);
    else shaker(t, v);
  }
  const BASS_808 = { trap: 1, drill: 1, pluggnb: 1 };
  const BASS_PLUCK = { disco: 1, house: 1 };
  function bass(style, midi, t, durSec, v) {
    if (BASS_808[style]) bass808(t, midi, durSec, v);
    else if (BASS_PLUCK[style]) bassPluck(t, midi, v);
    else bassSub(t, midi, durSec, v);
  }
  function chords(style, midi, t, durSec, v) {
    if (style === 'soul' || style === 'cinematic') strings(t, midi, Math.min(durSec, 1.6), v);
    else if (style === 'pluggnb') { const o = osc('triangle', mf(midi)); const g = adsr(t, 0.3 * v, 0.005, 0.3, 0.1); o.connect(g).connect(master); o.start(t); o.stop(t + 0.5); }
    else if (style === 'drill') stab(t, midi, v, 2000);
    else stab(t, midi, v);
  }
  function lead(style, midi, t, durSec, v) {
    if (style === 'pluggnb') leadPluck(t, midi, v);
    else if (style === 'soul') leadSoft(t, midi, durSec, v);
    else if (style === 'cinematic') strings(t, midi, Math.min(durSec, 1.2), v * 1.4);
    else if (style === 'disco') sawStack(t, midi, Math.min(durSec, 0.22), v, 3600, 0.24, 0.005);
    else if (style === 'drill') leadSaw(t, midi, durSec, v, 2200);
    else leadSaw(t, midi, durSec, v);
  }
  function voice(style, track, e, t, durSec) {
    const v = Math.max(0.05, e.vel / 100);
    if (e.drum || track === 'drums') { drums(e.midi, t, v); return; }
    if (track === 'bass') { bass(style, e.midi, t, durSec, v); return; }
    if (track === 'chords') { chords(style, e.midi, t, durSec, v); return; }
    lead(style, e.midi, t, durSec, v);
  }
  return { reset, voice };
}
