// audio.js — motore audio v3: timbri per track selezionabili + carattere per stile.
// Voci: drums kit A/B, bass 808/Sub/Pluck, lead Saw/Pluck/Soft/Strings,
// chords Stab/Pad/Keys. Gain+mute+reverb per track, master volume + clipper.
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

// carattere timbrico per stile (INTERPRETAZIONE delle sonorità di riferimento)
export const STYLE_SOUND = {
  trap:      { bass: '808',   lead: 'Saw',     chords: 'Stab', kit: 'A', leadCut: 3200, verb: 0.16 },
  drill:     { bass: '808',   lead: 'Saw',     chords: 'Stab', kit: 'A', leadCut: 2100, verb: 0.18 },
  disco:     { bass: 'Pluck', lead: 'Saw',     chords: 'Stab', kit: 'B', leadCut: 3600, verb: 0.12 },
  pluggnb:   { bass: '808',   lead: 'Pluck',   chords: 'Keys', kit: 'B', leadCut: 4500, verb: 0.2 },
  house:     { bass: 'Pluck', lead: 'Saw',     chords: 'Stab', kit: 'A', leadCut: 3400, verb: 0.14 },
  cinematic: { bass: 'Sub',   lead: 'Strings', chords: 'Pad',  kit: 'B', leadCut: 2200, verb: 0.26 },
  soul:      { bass: 'Sub',   lead: 'Soft',    chords: 'Keys', kit: 'B', leadCut: 2600, verb: 0.22 },
  boombap:   { bass: 'Sub',   lead: 'Soft',    chords: 'Stab', kit: 'A', leadCut: 2400, verb: 0.16 },
};
export const TIMBRES = {
  bass: ['808', 'Sub', 'Pluck'],
  lead: ['Saw', 'Pluck', 'Soft', 'Strings'],
  chords: ['Stab', 'Pad', 'Keys'],
  drums: ['Kit A', 'Kit B'],
};

export function createEngine(ctx, opts = {}) {
  const verbAmt = opts.verb ?? 0.16;
  const noiseBuf = noiseBuffer(ctx);
  const master = ctx.createGain(); master.gain.value = opts.volume ?? 0.9;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -16; comp.knee.value = 20; comp.ratio.value = 4;
  comp.attack.value = 0.004; comp.release.value = 0.18;
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -3; limiter.knee.value = 0; limiter.ratio.value = 20;
  limiter.attack.value = 0.001; limiter.release.value = 0.08;
  master.connect(comp);
  if (opts.clipper !== false) { comp.connect(limiter); limiter.connect(ctx.destination); }
  else comp.connect(ctx.destination);
  const verb = ctx.createConvolver(); verb.buffer = impulse(ctx);
  const trackGain = {}, verbSend = {};
  for (const t of ['drums', 'bass', 'chords', 'lead']) {
    trackGain[t] = ctx.createGain(); trackGain[t].gain.value = 1; trackGain[t]._v = 1;
    verbSend[t] = ctx.createGain(); verbSend[t].gain.value = 0;
    trackGain[t].connect(master);
    verbSend[t].connect(verb);
  }
  const wet = ctx.createGain(); wet.gain.value = verbAmt;
  verb.connect(wet); wet.connect(master);
  const drive = ctx.createWaveShaper(); drive.curve = driveCurve(2.5);

  let last808 = null;
  const reset = () => { last808 = null; };
  const setGain = (t, v) => { if (trackGain[t]) trackGain[t].gain.value = v; };
  const setMute = (t, m) => { if (trackGain[t]) trackGain[t].gain.value = m ? 0 : (trackGain[t]._v ?? 1); };
  const setBase = (t, v) => { if (trackGain[t]) trackGain[t]._v = v; };
  const setVerb = (t, v) => { if (verbSend[t]) verbSend[t].gain.value = v; };
  const setMaster = v => { master.gain.value = v; };
  const out = t => trackGain[t];
  const send = (t, node) => { node.connect(out(t)); node.connect(verbSend[t]); verbSend[t].connect(verb); };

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
  function kick(t, v, kit) {
    const bright = kit === 'B';
    const o = osc('sine', bright ? 140 : 155);
    o.frequency.exponentialRampToValueAtTime(bright ? 45 : 41, t + 0.11);
    const g = adsr(t, 0.95 * v, 0.003, 0.3, 0.06);
    o.connect(g); g.connect(out('drums')); o.start(t); o.stop(t + 0.45);
    const n = noiseSrc(), hp = ctx.createBiquadFilter();
    hp.type = 'highpass'; hp.frequency.value = bright ? 5000 : 4000;
    const ng = adsr(t, 0.22 * v, 0.001, 0.02, 0.01);
    n.connect(hp); hp.connect(ng); ng.connect(out('drums')); n.start(t); n.stop(t + 0.1);
  }
  function snare(t, v, kit) {
    const n = noiseSrc(), bp = ctx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = kit === 'B' ? 2200 : 1900; bp.Q.value = 0.8;
    const g = adsr(t, 0.55 * v, 0.001, 0.16, 0.05);
    n.connect(bp); bp.connect(g); send('drums', g); n.start(t); n.stop(t + 0.3);
    const o = osc('triangle', kit === 'B' ? 210 : 190);
    const bg = adsr(t, 0.4 * v, 0.001, 0.08, 0.02);
    o.connect(bg); bg.connect(out('drums')); o.start(t); o.stop(t + 0.15);
  }
  function clap(t, v) {
    [[0, 0.03, 0.32], [0.013, 0.03, 0.38], [0.027, 0.16, 0.6]].forEach(([dt, dur, gv]) => {
      const n = noiseSrc(), bp = ctx.createBiquadFilter();
      bp.type = 'bandpass'; bp.frequency.value = 1200; bp.Q.value = 1.4;
      const g = adsr(t + dt, gv * v, 0.001, dur, 0.04);
      n.connect(bp); bp.connect(g); send('drums', g); n.start(t + dt); n.stop(t + dt + dur + 0.1);
    });
  }
  function hat(t, v, open, kit) {
    const dur = open ? (kit === 'B' ? 0.4 : 0.34) : 0.045;
    const n = noiseSrc(), hp = ctx.createBiquadFilter();
    hp.type = 'highpass'; hp.frequency.value = kit === 'B' ? 8600 : 7800;
    const g = adsr(t, 0.32 * v, 0.001, dur, 0.02);
    n.connect(hp); hp.connect(g); g.connect(out('drums')); n.start(t); n.stop(t + dur + 0.1);
    const o = osc('square', 9200);
    const mg = adsr(t, 0.05 * v, 0.001, dur, 0.015);
    o.connect(mg); mg.connect(out('drums')); o.start(t); o.stop(t + dur + 0.08);
  }
  function rim(t, v) {
    const o = osc('square', 1700);
    const g = adsr(t, 0.25 * v, 0.001, 0.03, 0.01);
    o.connect(g); g.connect(out('drums')); o.start(t); o.stop(t + 0.08);
  }
  function shaker(t, v) {
    const n = noiseSrc(), hp = ctx.createBiquadFilter();
    hp.type = 'highpass'; hp.frequency.value = 6000;
    const g = adsr(t, 0.16 * v, 0.002, 0.07, 0.03);
    n.connect(hp); hp.connect(g); g.connect(out('drums')); n.start(t); n.stop(t + 0.15);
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
    o.connect(drive); drive.connect(g); g.connect(out('bass'));
    o.start(t); o.stop(t + durSec + 0.3);
  }
  function bassPluck(t, midi, v) {
    const o = osc('triangle', mf(midi));
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1400;
    const g = adsr(t, 0.7 * v, 0.004, 0.2, 0.05);
    o.connect(lp); lp.connect(g); g.connect(out('bass')); o.start(t); o.stop(t + 0.4);
  }
  function bassSub(t, midi, durSec, v) {
    const o = osc('sine', mf(midi));
    const g = adsr(t, 0.8 * v, 0.01, Math.max(0.2, durSec), 0.08);
    o.connect(g); g.connect(out('bass')); o.start(t); o.stop(t + durSec + 0.2);
  }
  // ---------- lead / accordi ----------
  function sawStack(t, midi, durSec, v, cutoff, peak = 0.2, attack = 0.012, dest = 'lead') {
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = cutoff;
    const g = adsr(t, peak * v, attack, Math.max(attack, durSec), 0.07);
    lp.connect(g); g.connect(out(dest));
    [-7, 7].forEach(c => {
      const o = osc('sawtooth', mf(midi)); o.detune.value = c;
      o.connect(lp); o.start(t); o.stop(t + durSec + 0.2);
    });
    if (dest === 'lead') g.connect(verbSend.lead), verbSend.lead.connect(verb);
  }
  function leadPluck(t, midi, v) {
    const o = osc('triangle', mf(midi)), o2 = osc('sine', mf(midi + 12));
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 4500;
    const g = adsr(t, 0.5 * v, 0.004, 0.28, 0.08);
    const g2 = adsr(t, 0.2 * v, 0.004, 0.2, 0.06);
    o.connect(lp); lp.connect(g); g.connect(out('lead')); o.start(t); o.stop(t + 0.5);
    o2.connect(g2); g2.connect(out('lead')); o2.start(t); o2.stop(t + 0.4);
  }
  function leadSoft(t, midi, durSec, v) {
    const o = osc('sine', mf(midi)), o2 = osc('triangle', mf(midi + 12));
    const lfo = osc('sine', 5.5), lg = ctx.createGain(); lg.gain.value = 4;
    lfo.connect(lg); lg.connect(o.frequency); lfo.start(t); lfo.stop(t + durSec + 0.3);
    const g = adsr(t, 0.5 * v, 0.03, Math.max(0.1, durSec), 0.1);
    const g2 = adsr(t, 0.12 * v, 0.03, Math.max(0.1, durSec), 0.1);
    o.connect(g); g.connect(out('lead')); o.start(t); o.stop(t + durSec + 0.3);
    o2.connect(g2); g2.connect(out('lead')); o2.start(t); o2.stop(t + durSec + 0.3);
    o.connect(verbSend.lead); verbSend.lead.connect(verb);
  }
  function strings(t, midi, durSec, v, dest = 'lead') {
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200;
    const g = adsr(t, 0.16 * v, 0.4, Math.max(0.5, durSec), 0.4);
    lp.connect(g); g.connect(out(dest));
    [-8, 0, 8].forEach(c => {
      const o = osc('sawtooth', mf(midi)); o.detune.value = c;
      o.connect(lp); o.start(t); o.stop(t + durSec + 0.9);
    });
    g.connect(dest === 'lead' ? verbSend.lead : verbSend.chords);
    (dest === 'lead' ? verbSend.lead : verbSend.chords).connect(verb);
  }
  function stab(t, midi, v, cutoff = 2800) { sawStack(t, midi, 0.14, v * 1.4, cutoff, 0.22, 0.004, 'chords'); }
  function epiano(t, midi, durSec, v) {
    const o = osc('sine', mf(midi)), o2 = osc('sine', mf(midi) * 2.001);
    const g = adsr(t, 0.4 * v, 0.005, Math.min(durSec, 0.8), 0.25);
    const g2 = adsr(t, 0.12 * v, 0.005, 0.3, 0.15);
    o.connect(g); g.connect(out('chords')); o.start(t); o.stop(t + durSec + 0.5);
    o2.connect(g2); g2.connect(out('chords')); o2.start(t); o2.stop(t + 0.6);
  }
  // ---------- dispatcher ----------
  function voice(style, track, e, t, durSec, timbres = {}) {
    const v = Math.max(0.05, e.vel / 100);
    const tb = timbres.bass, tl = timbres.lead, tc = timbres.chords, kit = timbres.kit || 'A';
    if (e.drum || track === 'drums') {
      if (e.midi === 36) kick(t, v, kit);
      else if (e.midi === 38) snare(t, v, kit);
      else if (e.midi === 39) clap(t, v);
      else if (e.midi === 42) hat(t, v, false, kit);
      else if (e.midi === 46) hat(t, v, true, kit);
      else if (e.midi === 37) rim(t, v);
      else shaker(t, v);
      return;
    }
    if (track === 'bass') {
      if (tb === 'Pluck') bassPluck(t, e.midi, v);
      else if (tb === 'Sub') bassSub(t, e.midi, durSec, v);
      else bass808(t, e.midi, durSec, v);
      return;
    }
    if (track === 'chords') {
      if (tc === 'Pad') strings(t, e.midi, Math.min(durSec, 1.6), v, 'chords');
      else if (tc === 'Keys') epiano(t, e.midi, durSec, v);
      else if (style === 'drill') stab(t, e.midi, v, 2000);
      else stab(t, e.midi, v);
      return;
    }
    if (tl === 'Pluck') leadPluck(t, e.midi, v);
    else if (tl === 'Soft') leadSoft(t, e.midi, durSec, v);
    else if (tl === 'Strings') strings(t, e.midi, Math.min(durSec, 1.2), v * 1.4);
    else if (style === 'disco') sawStack(t, e.midi, Math.min(durSec, 0.22), v, 3600, 0.24, 0.005);
    else leadSaw(t, e.midi, durSec, v);
  }
  function leadSaw(t, midi, durSec, v, cutoff = 3200) { sawStack(t, midi, durSec, v, cutoff); }
  return { reset, voice, setGain, setBase, setMute, setVerb, setMaster };
}
