// midigen app v3 — UI stile Songen sopra l'engine. Solo presentazione è INTERPRETAZIONE.
import { nameToMidi, midiToName, snapToScale, mulberry32, TICKS_PER_STEP } from '../src/midigen/core.js';
import { chordTones, voiceSustained } from '../src/midigen/chords.js';
import { genMemorable } from '../src/midigen/melody.js';
import { TRAP_LOOPS, DRILL_COLORS, PLUGGNB_SHAPES, SOUL_LOOPS, DARK_LOOPS, WAVY_LOOPS, CINEMATIC_LOOPS } from '../src/midigen/progressions.js';
import { template, byEar } from '../src/midigen/arrangement.js';
import { generateSong, STYLES } from '../src/midigen/index.js';
import { writeMidi } from '../src/midigen/smf.js';
import { createEngine, STYLE_SOUND, TIMBRES } from './audio.js';

const $ = id => document.getElementById(id);
const STEP = TICKS_PER_STEP;
const GENRES = [
  ['trap', 'Trap', '808 pesante · hat a terzine'], ['drill', 'Drill', 'slide 808 · snare fuori griglia'],
  ['disco', 'Disco', '110 BPM · bounce funky'], ['pluggnb', 'PluggnB', 'campane sparse · jazzy'],
  ['house', 'House', 'four-on-the-floor · piano'], ['boombap', 'Boom Bap', 'swing polveroso'],
  ['cinematic', 'Cinematic', 'archi · ottoni'], ['soul', 'Soul', 'tasti morbidi · caldo'],
];
const LIBS = {
  trap: TRAP_LOOPS, drill: DRILL_COLORS, soul: SOUL_LOOPS, dark: DARK_LOOPS,
  wavy: WAVY_LOOPS, cinematic: CINEMATIC_LOOPS,
  joy: [{ name: 'joy', chords: [[0, 'min'], [8, 'maj'], [3, 'maj'], [5, 'min']].map(([root, q]) => ({ root, q })) }],
};
const QSUFFIX = { maj: '', min: 'm', dim: 'dim', aug: 'aug', sus2: 'sus2', sus4: 'sus4', 5: '5', 7: '7', m7: 'm7', maj7: 'maj7', 9: '9', m9: 'm9', add9: 'add9', madd9: 'm(add9)', '7#5': '7#5', '7b9': '7b9', '7#9': '7#9', 6: '6', m6: 'm6' };
const TRACKS = ['drums', 'bass', 'chords', 'lead'];
const TCOL = { drums: '#4aa8ff', bass: '#ff5a5a', chords: '#3ddc84', lead: '#ffc93c' };

const S = {
  style: 'trap', seed: 7, key: 'A1', mode: 'minor',
  swing: 50, human: 0, tpl: 'trap', sections: null,
  chordLib: 'auto', chordOv: {}, chordPage: 0,
  leadExtra: [], leadDel: new Set(),
  view: 'create', shapeTab: 'notes',
  song: null, name: '', libId: null,
  blend: null,
  playing: false, playPos: 0, loopMode: false, selSection: 0,
  pxStep: 7, pianoMode: 'draw', show: { lead: 1, chords: 1, bass: 1, drums: 1 },
  mix: null, timbres: null,
  undo: [], redo: [],
  lib: [], recent: [], hist: [7], histIdx: 0,
  exportRange: 'full', wantAudio: true, wantMidi: true, countIn: false, normalize: true,
  settings: { volume: 0.9, verb: 0.16, audioFmt: 'mp3' },
};
function defMix() {
  const m = { master: { g: 0.9, clip: true } };
  for (const t of TRACKS) m[t] = { g: 1, m: 0, fx: t === 'lead' || t === 'drums' ? 1 : 0 };
  return m;
}
S.mix = defMix();

// ---------- song ----------
function effBpm() { return S.song && S.song.bpm; }
function keyOffset() { return nameToMidi(S.key) - nameToMidi(S.song.tonic); }
function chordSet() { return S.chordLib === 'auto' ? S.song.chordSet : LIBS[S.chordLib]; }
function chordShort(ch) { return midiToName(nameToMidi(S.song.tonic) + 12 + ch.root + keyOffset()).replace(/\d+$/, '') + (QSUFFIX[ch.q] ?? ch.q); }
function progName() { return S.song.prog; }
const ADJ = ['Midnight', 'Thrash', 'Sprightly', 'Velvet', 'Neon', 'Rusty', 'Golden', 'Hollow', 'Electric', 'Silent'];
const NOUN = ['Motion', 'Arc', 'Serenade', 'Drive', 'Bloom', 'Mirage', 'Circuit', 'Harbor', 'Fever', 'Atlas'];
function loopName(seed) { const r = mulberry32(seed); return ADJ[Math.floor(r() * ADJ.length)] + ' ' + NOUN[Math.floor(r() * NOUN.length)]; }

function buildSong() {
  S.song = generateSong(S.style, {
    seed: S.seed, tonic: S.key, mode: S.mode,
    tpl: S.tpl, mutes: null,
    chords: S.chordLib === 'auto' ? null : LIBS[S.chordLib],
    sections: S.sections,
    blend: S.blend,
  });
  S.song.barChords = S.song.barChords.map((c, i) => (S.chordOv[i] != null ? S.chordOv[i] % chordSet().length : c % chordSet().length));
  if (!S.name) S.name = loopName(S.seed * 7 + S.style.length);
  S.selSection = Math.min(S.selSection, S.song.sections.length - 1);
}
function renderedTracks() {
  const sg = S.song;
  const out = { lead: sg.tracks.lead.filter(n => !S.leadDel.has(n.tick + ':' + n.midi)).concat(S.leadExtra), chords: [...sg.tracks.chords], bass: [...sg.tracks.bass], drums: [...sg.tracks.drums] };
  for (const b in S.chordOv) {
    const bar = +b, t0 = bar * 16 * STEP, t1 = t0 + 16 * STEP;
    const set = chordSet(), ch = set[S.chordOv[bar] % set.length];
    const T = nameToMidi(sg.tonic) + 12;
    out.chords = out.chords.filter(n => !(n.tick >= t0 && n.tick < t1));
    out.chords.push(...voiceSustained(chordTones(T, ch), t0, 16 * STEP, 70));
    out.bass = out.bass.filter(n => !(n.tick >= t0 && n.tick < t1));
    out.bass.push({ midi: T - 12 + ch.root, tick: t0, dur: 6 * STEP, vel: 100 });
  }
  return out;
}
function allEvents() {
  const off = keyOffset(), rng = mulberry32(S.seed * 1000 + 3);
  const out = [];
  const tr = renderedTracks();
  for (const [tname, evs] of Object.entries(tr)) {
    for (const e of evs) {
      const step = Math.round(e.tick / STEP);
      let tick = e.tick, vel = e.vel, midi = e.midi;
      const drum = !!e.drum || tname === 'drums';
      if (!drum) midi += off;
      else if (tname === 'drums') midi = e.midi;
      if (S.swing > 50 && midi !== 36) {
        if (step % 2 === 1) tick += Math.round(((S.swing - 50) / 50) * STEP);
      }
      if (S.human > 0) {
        vel = Math.max(1, Math.min(127, Math.round(vel * (1 + (rng() * 2 - 1) * S.human * 0.3 / 100))));
        tick += Math.round((rng() * 2 - 1) * (S.human / 100) * STEP * 0.25);
      }
      out.push({ midi, tick: Math.max(0, tick), dur: e.dur, vel, drum, track: tname });
    }
  }
  return out.sort((a, b) => a.tick - b.tick);
}
function sliceBars(evs, b0, b1) {
  const t0 = b0 * 16 * STEP, t1 = b1 * 16 * STEP;
  return evs.filter(e => e.tick >= t0 && e.tick < t1).map(e => ({ ...e, tick: e.tick - t0 }));
}
function songSec() { return S.song.totalBars * 16 * STEP / 480 / S.song.bpm * 60; }
function fmtTime(s) { return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'); }
function blendMembers() { return (S.song.blend && S.song.blend.length > 1) ? S.song.blend : [S.style]; }
function styleLabel() { const m = S.song.blend; return m && m.length > 1 ? m.join(' + ') : S.song.style; }
function timbresFor() {
  if (S.timbres) return S.timbres;
  const M = blendMembers();
  if (M.length < 2) { const g = STYLE_SOUND[S.style]; return { bass: g.bass, lead: g.lead, chords: g.chords, kit: g.kit === 'B' ? 'Kit B' : 'Kit A' }; }
  const r = mulberry32(S.seed * 31 + 7);
  const pk = () => M[Math.floor(r() * M.length)];
  const g = s => STYLE_SOUND[s];
  const b = g(pk()), l = g(pk()), c = g(pk()), k = g(pk());
  return { bass: b.bass, lead: l.lead, chords: c.chords, kit: k.kit === 'B' ? 'Kit B' : 'Kit A' };
}

// ---------- audio ----------
let AC = null, ENG = null, schedTimer = null, redrawTimer = null;
function actx() {
  if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
  return AC;
}
function applyMix(eng) {
  const tb = timbresFor();
  for (const t of TRACKS) {
    const m = S.mix[t];
    eng.setBase(t, m.g);
    eng.setGain(t, m.m ? 0 : m.g);
    eng.setVerb(t, m.fx ? (STYLE_SOUND[S.style].verb ?? 0.16) : 0);
  }
}
function loopRange() {
  if (!S.loopMode) return null;
  let b = 0;
  const sec = S.song.sections[S.selSection];
  for (let i = 0; i < S.selSection; i++) b += S.song.sections[i].bars;
  return { b0: b, b1: b + sec.bars };
}
function stopPlay() {
  if (schedTimer) clearInterval(schedTimer);
  if (redrawTimer) clearInterval(redrawTimer);
  schedTimer = redrawTimer = null;
  if (AC) { AC.close().catch(() => {}); AC = null; }
  ENG = null;
  S.playing = false; S.playPos = 0;
  updatePlayIcons();
}
function playSong() {
  stopPlay();
  const c = actx();
  ENG = createEngine(c, { volume: S.settings.volume, verb: S.settings.verb, clipper: S.mix.master.clip });
  ENG.reset(); applyMix(ENG);
  const bpm = effBpm(), spt = 60 / bpm / 480;
  let evs = allEvents();
  const rg = loopRange();
  let rangeLen = 0;
  if (rg) { evs = sliceBars(evs, rg.b0, rg.b1); rangeLen = (rg.b1 - rg.b0) * 16 * STEP; }
  const tb = timbresFor();
  const t0 = c.currentTime + 0.15;
  const endTick = evs.length ? evs[evs.length - 1].tick + 960 : 0;
  const totalTicks = rg ? rangeLen : S.song.totalBars * 16 * STEP;
  let i = 0;
  schedTimer = setInterval(() => {
    if (!AC) return;
    const ahead = c.currentTime + 0.6;
    while (i < evs.length && t0 + evs[i].tick * spt < ahead) {
      ENG.voice(S.style, evs[i].track, evs[i], Math.max(t0, t0 + evs[i].tick * spt), evs[i].dur * spt, tb);
      i++;
    }
    S.playPos = Math.min(1, (evs.length && i > 0 ? evs[Math.min(i, evs.length - 1)].tick : 0) / Math.max(1, totalTicks));
    if (i >= evs.length && c.currentTime > t0 + endTick * spt + 0.5) { stopPlay(); render(); return; }
  }, 120);
  redrawTimer = setInterval(() => { if (S.view === 'song' || S.view === 'piano') drawOverlays(); }, 150);
  S.playing = true; updatePlayIcons();
}
function updatePlayIcons() {
  document.querySelectorAll('.playIco').forEach(b => b.textContent = S.playing ? '⏸' : '▶');
}
// ---------- export ----------
function download(url, name) { const a = document.createElement('a'); a.href = url; a.download = name; a.click(); }
function exportRange() { return S.exportRange === 'loop' ? { b0: 0, b1: Math.min(8, S.song.totalBars) } : null; }
function exportMidi() {
  let evs = allEvents();
  const rg = exportRange();
  if (rg) evs = sliceBars(evs, rg.b0, rg.b1);
  if (S.countIn) evs = [{ midi: 37, tick: 0, dur: STEP, vel: 90, drum: true, track: 'drums' }, { midi: 37, tick: 4 * STEP, dur: STEP, vel: 90, drum: true, track: 'drums' }, { midi: 37, tick: 8 * STEP, dur: STEP, vel: 90, drum: true, track: 'drums' }, { midi: 37, tick: 12 * STEP, dur: STEP, vel: 110, drum: true, track: 'drums' }, ...evs.map(e => ({ ...e, tick: e.tick + 16 * STEP }))];
  const by = { lead: [], chords: [], bass: [], drums: [] };
  for (const e of evs) by[e.track].push({ midi: e.midi, tick: e.tick, dur: e.dur, vel: e.vel, drum: e.drum });
  const bytes = writeMidi({
    bpm: effBpm(),
    tracks: [
      { name: 'lead', program: 81, channel: 0, events: by.lead },
      { name: 'chords', program: 48, channel: 1, events: by.chords },
      { name: 'bass', program: 33, channel: 2, events: by.bass },
      { name: 'drums', drums: true, events: by.drums },
    ],
  });
  download(URL.createObjectURL(new Blob([bytes], { type: 'audio/midi' })), fname() + '.mid');
  toast(`MIDI: ${bytes.length} B · ${effBpm()} BPM · ${evs.length} eventi`);
}
async function exportAudio() {
  toast('Render audio…');
  const bpm = effBpm(), spt = 60 / bpm / 480;
  let evs = allEvents();
  const rg = exportRange();
  if (rg) evs = sliceBars(evs, rg.b0, rg.b1);
  if (S.countIn) evs = [{ midi: 37, tick: 0, dur: STEP, vel: 90, drum: true, track: 'drums' }, { midi: 37, tick: 4 * STEP, dur: STEP, vel: 90, drum: true, track: 'drums' }, { midi: 37, tick: 8 * STEP, dur: STEP, vel: 90, drum: true, track: 'drums' }, { midi: 37, tick: 12 * STEP, dur: STEP, vel: 110, drum: true, track: 'drums' }, ...evs.map(e => ({ ...e, tick: e.tick + 16 * STEP }))];
  const endSec = (evs.length ? evs[evs.length - 1].tick : 0) * spt + 1.5;
  const sr = 44100;
  const oc = new OfflineAudioContext(2, Math.ceil(endSec * sr), sr);
  const eng = createEngine(oc, { volume: S.settings.volume, verb: S.settings.verb, clipper: S.mix.master.clip });
  eng.reset(); applyMix(eng);
  const tb = timbresFor();
  for (const e of evs) eng.voice(S.style, e.track, e, e.tick * spt, e.dur * spt, tb);
  let buf = await oc.startRendering();
  if (S.normalize) {
    let peak = 0;
    for (let ch = 0; ch < buf.numberOfChannels; ch++) { const d = buf.getChannelData(ch); for (let i = 0; i < d.length; i += 7) peak = Math.max(peak, Math.abs(d[i])); }
    if (peak > 0.01) { const g = Math.min(4, 0.92 / peak); for (let ch = 0; ch < buf.numberOfChannels; ch++) { const d = buf.getChannelData(ch); for (let i = 0; i < d.length; i++) d[i] *= g; } }
  }
  const fmt = S.settings.audioFmt || 'mp3';
  if (fmt === 'mp3' && typeof lamejs !== 'undefined') {
    const t0 = performance.now();
    const blob = encodeMp3(buf);
    download(URL.createObjectURL(blob), fname() + '.mp3');
    const kb = Math.round(blob.size / 1024);
    toast(`MP3: ${kb} KB · ${endSec.toFixed(1)}s`);
    logExport(`MP3 128kbps · ${kb} KB · ${endSec.toFixed(1)}s · codifica ${((performance.now() - t0) / 1000).toFixed(1)}s`);
  } else {
    if (fmt === 'mp3') toast('Encoder MP3 mancante: uso WAV');
    download(URL.createObjectURL(new Blob([encodeWav(buf)], { type: 'audio/wav' })), fname() + '.wav');
    toast(`WAV: ${endSec.toFixed(1)}s · 44.1kHz stereo`);
    logExport(`WAV 16bit · ${endSec.toFixed(1)}s · 44.1kHz stereo`);
  }
}
function logExport(msg) { const el = $('exportLog'); if (el) el.textContent = msg; }
function encodeMp3(buf) {
  const sr = buf.sampleRate;
  const L = buf.getChannelData(0), R = buf.numberOfChannels > 1 ? buf.getChannelData(1) : L;
  const enc = new lamejs.Mp3Encoder(2, sr, 128);
  const NS = 1152, parts = [];
  const li = new Int16Array(NS), ri = new Int16Array(NS);
  for (let i = 0; i < L.length; i += NS) {
    const m = Math.min(NS, L.length - i);
    li.fill(0); ri.fill(0);
    for (let j = 0; j < m; j++) {
      li[j] = Math.max(-1, Math.min(1, L[i + j])) * 32767;
      ri[j] = Math.max(-1, Math.min(1, R[i + j])) * 32767;
    }
    const d = enc.encodeBuffer(li, ri);
    if (d.length) parts.push(new Uint8Array(d.buffer, d.byteOffset, d.length));
  }
  const e = enc.flush();
  if (e.length) parts.push(new Uint8Array(e.buffer, e.byteOffset, e.length));
  return new Blob(parts, { type: 'audio/mpeg' });
}
function fname() { return (S.name || 'midigen').replace(/\s+/g, '-').toLowerCase(); }
function encodeWav(buf) {
  const n = buf.length, ch = 2, sr = buf.sampleRate, bytes = 44 + n * ch * 2;
  const ab = new ArrayBuffer(bytes), v = new DataView(ab);
  const ws = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  ws(0, 'RIFF'); v.setUint32(4, bytes - 8, true); ws(8, 'WAVEfmt '); v.setUint32(16, 16, true);
  v.setUint16(20, 1, true); v.setUint16(22, ch, true); v.setUint32(24, sr, true);
  v.setUint32(28, sr * ch * 2, true); v.setUint16(32, ch * 2, true); v.setUint16(34, 16, true);
  ws(36, 'data'); v.setUint32(40, n * ch * 2, true);
  const L = buf.getChannelData(0), R = buf.numberOfChannels > 1 ? buf.getChannelData(1) : L;
  for (let i = 0; i < n; i++) {
    v.setInt16(44 + i * 4, Math.max(-1, Math.min(1, L[i])) * 32767, true);
    v.setInt16(44 + i * 4 + 2, Math.max(-1, Math.min(1, R[i])) * 32767, true);
  }
  return ab;
}
// ---------- persistence / history ----------
function loadJSON(k, fb) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? fb; } catch (e) { return fb; } }
function saveJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function persistLib() { saveJSON('midigen.lib.v1', S.lib); }
function persistSettings() { saveJSON('midigen.set.v1', S.settings); }
function snap() { return { name: S.name, style: S.style, blend: S.blend ? [...S.blend] : null, seed: S.seed, key: S.key, mode: S.mode, swing: S.swing, human: S.human, tpl: S.tpl, sections: S.sections ? JSON.parse(JSON.stringify(S.sections)) : null, date: Date.now() }; }
function applySnap(s) {
  const was = S.playing; if (was) stopPlay();
  Object.assign(S, { name: s.name, style: s.style, blend: s.blend ? [...s.blend] : null, seed: s.seed, key: s.key, mode: s.mode, swing: s.swing, human: s.human, tpl: s.tpl, sections: s.sections, chordOv: {}, leadExtra: [], leadDel: new Set(), timbres: null, mix: defMix(), selSection: 0, loopMode: false });
  buildSong();
  if (was) playSong();
}
function pushRecent() {
  S.recent.unshift(snap());
  S.recent = S.recent.slice(0, 10);
}
function pushHist(seed) {
  S.hist = S.hist.slice(0, S.histIdx + 1);
  S.hist.push(seed); if (S.hist.length > 40) S.hist.shift();
  S.histIdx = S.hist.length - 1;
}
function newVariation(seed) {
  S.seed = seed ?? (1 + Math.floor(Math.random() * 9999));
  S.name = ''; S.libId = null;
  pushHist(S.seed); pushRecent();
}
function keepPlaying(fn) {
  const was = S.playing;
  if (was) stopPlay();
  fn();
  if (was) playSong();
}
function pushUndo() {
  S.undo.push({ leadExtra: S.leadExtra.map(n => ({ ...n })), leadDel: [...S.leadDel], chordOv: { ...S.chordOv } });
  if (S.undo.length > 50) S.undo.shift();
  S.redo = [];
}
function doUndo() {
  if (!S.undo.length) return;
  S.redo.push({ leadExtra: S.leadExtra.map(n => ({ ...n })), leadDel: [...S.leadDel], chordOv: { ...S.chordOv } });
  const s = S.undo.pop();
  S.leadExtra = s.leadExtra; S.leadDel = new Set(s.leadDel); S.chordOv = s.chordOv;
  buildSong(); render();
}
function doRedo() {
  if (!S.redo.length) return;
  S.undo.push({ leadExtra: S.leadExtra.map(n => ({ ...n })), leadDel: [...S.leadDel], chordOv: { ...S.chordOv } });
  const s = S.redo.pop();
  S.leadExtra = s.leadExtra; S.leadDel = new Set(s.leadDel); S.chordOv = s.chordOv;
  buildSong(); render();
}
let toastTimer = null;
function toast(msg) {
  let t = $('toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

// ---------- shell / nav ----------
function shell() {
  document.body.innerHTML = `<div id="app">
    <div id="screen"></div>
    <nav class="nav" id="nav">
      <button data-v="create"><span>✨</span>Create</button>
      <button data-v="library"><span>📚</span>Library</button>
    </nav>
    <div id="sheet" hidden></div>
  </div>`;
  $('nav').onclick = e => { const b = e.target.closest('button'); if (b) { S.view = b.dataset.v; render(); } };
}
function render() {
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('on', b.dataset.v === S.view || (S.view !== 'library' && b.dataset.v === 'create' && S.view !== 'library' && ['create','style','genres','shape','piano','arrange','song','export'].includes(S.view) && b.dataset.v === 'create')));
  $('nav').hidden = !(S.view === 'create' || S.view === 'library');
  ({ create: vCreate, style: vStyle, genres: vGenres, shape: vShape, piano: vPiano, arrange: vArrange, song: vSong, export: vExport, library: vLibrary })[S.view]();
  updatePlayIcons();
}
function topBar(title, opts = {}) {
  return `<div class="top"><button class="iconbtn" data-back>‹</button>
    <div><div class="name">${title}</div>${opts.sub ? `<div class="sub">${opts.sub}</div>` : ''}</div>
    <div class="sp"></div>${opts.right || ''}</div>`;
}
function wireBack(fallback = 'create') {
  const b = document.querySelector('[data-back]');
  if (b) b.onclick = () => { S.view = (S.stack && S.stack.length ? S.stack.pop() : null) || fallback; render(); };
}
function go(view) {
  S.stack = S.stack || [];
  if (S.view !== view) S.stack.push(S.view);
  if (S.stack.length > 12) S.stack.shift();
  S.view = view; render();
}

// ---------- CREATE ----------
function vCreate() {
  const inLib = S.libId && S.lib.some(e => e.id === S.libId);
  $('screen').innerHTML = `
  <div class="top"><div><div class="name" id="loopName">${S.name}</div>
    <div class="sub">${styleLabel()} · ${S.key.replace('1', '')} ${S.mode} · ${effBpm()} BPM</div></div>
    <div class="sp"></div><button class="cta" id="topExport">Export</button><button class="iconbtn" id="gearBtn">⚙</button></div>
  <div class="card hero"><canvas id="rings" width="340" height="300"></canvas>
    <button class="pill" id="toSong">Turn into song</button></div>
  <div class="card"><div class="krow">
    <span class="klabel">${S.key.replace('1', '')} ${S.mode === 'minor' ? 'minor' : 'major'} · ${effBpm()} BPM</span></div>
    <div class="row">
      <button class="keydot" id="keyDot" title="Cambia tonalità">${S.key.replace('1', '')}</button>
      <button class="chip" id="goSection">section</button>
      <button class="chip" id="goArrange">arrange</button>
      <div class="sp"></div>
      <div class="seg" id="feelSeg"><button data-f="feel" class="on">Feel</button><button data-f="loop" class="${S.loopMode ? 'on' : ''}">Loop</button></div>
    </div></div>
  <div class="card"><div class="tabs"><button id="tabRec" class="on">RECENT</button><button id="tabUns">UNSAVED</button></div>
    <div id="recList"></div></div>
  <div class="row"><button class="chip big2" id="keepBtn">🔖 Keep</button><button class="chip big2" id="shapeBtn">🎚 Shape</button></div>
  <button class="cta giant" id="genBtn">✨ Generate</button>
  <div style="height:8px"></div>`;
  drawRings();
  $('topExport').onclick = () => go('export');
  $('gearBtn').onclick = openSettings;
  $('toSong').onclick = () => go('arrange');
  $('goSection').onclick = () => go('song');
  $('goArrange').onclick = () => go('arrange');
  $('shapeBtn').onclick = () => go('shape');
  $('keyDot').onclick = () => keepPlaying(() => {
    const roots = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    S.key = roots[(roots.indexOf(S.key.replace('1', '')) + 1) % 12] + '1';
    buildSong(); render();
  });
  document.querySelectorAll('#feelSeg button').forEach(b => b.onclick = () => {
    if (b.dataset.f === 'feel') go('style');
    else { S.loopMode = !S.loopMode; render(); toast(S.loopMode ? 'Loop: sezione selezionata' : 'Loop: intero brano'); }
  });
  $('keepBtn').onclick = () => {
    if (S.libId && S.lib.some(e => e.id === S.libId)) { toast('Già in Library'); return; }
    const e = { id: 'l' + Date.now(), ...snap() };
    S.lib.unshift(e); S.libId = e.id; persistLib();
    toast('Kept in Library'); render();
  };
  $('genBtn').onclick = () => keepPlaying(() => { newVariation(); buildSong(); render(); });
  $('tabRec').onclick = () => { $('tabRec').classList.add('on'); $('tabUns').classList.remove('on'); drawRecent(false); };
  $('tabUns').onclick = () => { $('tabUns').classList.add('on'); $('tabRec').classList.remove('on'); drawRecent(true); };
  drawRecent(false);
  void inLib;
}
function drawRecent(unsaved) {
  const el = $('recList'); if (!el) return;
  if (unsaved) {
    const saved = S.libId && S.lib.some(e => e.id === S.libId);
    el.innerHTML = saved ? `<p class="dim">Tutto salvato ✓</p>` :
      `<div class="rec"><div><b>${S.name}</b><small>${S.style} · seed ${S.seed}</small></div><button class="chip" id="saveNow">Save</button></div>`;
    const sn = $('saveNow');
    if (sn) sn.onclick = () => { const e = { id: 'l' + Date.now(), ...snap() }; S.lib.unshift(e); S.libId = e.id; persistLib(); toast('Saved'); render(); };
    return;
  }
  if (!S.recent.length) { el.innerHTML = `<p class="dim">Genera il primo loop</p>`; return; }
  el.innerHTML = S.recent.slice(0, 5).map((r, i) => `<div class="rec" data-i="${i}"><div><b>${r.name}</b><small>${r.style} · ${r.key.replace('1', '')} ${r.mode} · ${STYLES[r.style].bpm} BPM</small></div><span class="load">›</span></div>`).join('');
  el.querySelectorAll('.rec').forEach(row => row.onclick = () => { applySnap(S.recent[+row.dataset.i]); S.view = 'create'; render(); });
}
function drawRings() {
  const c = $('rings'); if (!c) return;
  const x = c.getContext('2d'), W = c.width, H = c.height, cx = W / 2, cy = H / 2 - 8;
  x.clearRect(0, 0, W, H);
  const evs = allEvents();
  const dens = {};
  for (const t of TRACKS) dens[t] = evs.filter(e => e.track === t).length;
  const max = Math.max(1, ...Object.values(dens));
  const rings = [['drums', 128], ['bass', 104], ['chords', 80], ['lead', 56]];
  rings.forEach(([t, R], ri) => {
    const n = 26, frac = dens[t] / max;
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2 + ri * 0.3, a1 = a0 + (Math.PI * 2 / n) * (0.25 + 0.65 * frac);
      x.beginPath(); x.arc(cx, cy, R, a0, a1);
      x.strokeStyle = TCOL[t]; x.globalAlpha = 0.35 + 0.65 * frac; x.lineWidth = 5; x.stroke();
    }
    x.globalAlpha = 1;
  });
  // play centrale
  x.beginPath(); x.arc(cx, cy, 30, 0, 7); x.fillStyle = '#1c1c24'; x.fill();
  x.beginPath(); x.arc(cx, cy, 30, 0, 7); x.strokeStyle = '#ffc93c'; x.lineWidth = 2; x.stroke();
  x.fillStyle = '#fff';
  if (S.playing) { x.fillRect(cx - 8, cy - 9, 6, 18); x.fillRect(cx + 2, cy - 9, 6, 18); }
  else { x.beginPath(); x.moveTo(cx - 6, cy - 10); x.lineTo(cx + 10, cy); x.lineTo(cx - 6, cy + 10); x.fill(); }
  c.onclick = ev => {
    const r = c.getBoundingClientRect();
    const dx = (ev.clientX - r.left - r.width / 2), dy = (ev.clientY - r.top - (r.height / 2 - 8 * r.height / H));
    if (Math.hypot(dx, dy) < 34 * r.width / W) { S.playing ? stopPlay() : playSong(); drawRings(); updatePlayIcons(); }
  };
}

// ---------- STYLE (wheel) ----------
function vStyle() {
  const hist = S.hist.slice(-4).reverse().map(s => ({ seed: s }));
  $('screen').innerHTML = topBar('Style', { right: `<button class="iconbtn" id="styleX">✕</button>` }) + `
  <div class="seg bigseg"><button class="on">Feel</button><button id="toGenres">Genres</button></div>
  <p class="dim">Tap to explore</p>
  <div class="card"><canvas id="blob" width="340" height="300"></canvas></div>
  <div id="histRows">${histRows()}</div>
  <div class="tport"><button class="iconbtn" id="histBack">⏮</button>
    <button class="iconbtn big" id="stylePlay"><span class="playIco">▶</span></button>
    <button class="iconbtn" id="histFwd">⏭</button></div>
  <div class="row"><button class="chip big2" id="newVar">✨ New variation</button>
    <button class="cta big2" id="useLoop">Use this loop</button></div>`;
  drawBlob();
  $('styleX').onclick = () => go('create');
  $('toGenres').onclick = () => { S.view = 'genres'; render(); };
  $('stylePlay').onclick = () => { S.playing ? stopPlay() : playSong(); updatePlayIcons(); drawBlob(); };
  $('newVar').onclick = () => keepPlaying(() => { newVariation(); buildSong(); render(); });
  $('useLoop').onclick = () => go('create');
  $('histBack').onclick = () => keepPlaying(() => {
    if (S.histIdx > 0) { S.histIdx--; S.seed = S.hist[S.histIdx]; S.name = ''; buildSong(); render(); }
  });
  $('histFwd').onclick = () => keepPlaying(() => {
    if (S.histIdx < S.hist.length - 1) { S.histIdx++; S.seed = S.hist[S.histIdx]; S.name = ''; buildSong(); render(); }
    else { newVariation(); buildSong(); render(); }
  });
  void hist;
}
function histRows() {
  const seen = [], rows = [];
  for (let i = S.hist.length - 1; i >= 0 && rows.length < 3; i--) {
    void seen;
    const st = S._histStyle && S._histStyle[i];
    if (st && !rows.some(r => r.s === st)) rows.push({ s: st });
  }
  const cur = S.style;
  if (!rows.some(r => r.s === cur)) rows.unshift({ s: cur });
  const list = rows.slice(0, 3);
  return list.map(r => {
    const g = GENRES.find(g => g[0] === r.s) || [r.s, r.s, ''];
    return `<div class="grow" data-g="${g[0]}"><span class="bar" style="background:${TCOL.lead}"></span><div><b>${g[1]}</b></div><span class="load">›</span></div>`;
  }).join('') || `<p class="dim">Nessuna cronologia</p>`;
}
function drawBlob() {
  const c = $('blob'); if (!c) return;
  const x = c.getContext('2d'), W = c.width, H = c.height, cx = W / 2, cy = H / 2;
  x.clearRect(0, 0, W, H);
  const g = x.createRadialGradient(cx, cy, 10, cx, cy, 130);
  const cols = ['#ff5a5a', '#ffc93c', '#3ddc84', '#4aa8ff', '#c084fc'];
  cols.forEach((col, i) => g.addColorStop(i / (cols.length - 1), col));
  x.fillStyle = g;
  x.beginPath();
  const R = 118, rng = mulberry32(S.seed);
  const p1 = rng() * 6.28, p2 = rng() * 6.28;
  for (let a = 0; a <= 360; a += 3) {
    const t = a * Math.PI / 180;
    const r = R * (1 + 0.06 * Math.sin(3 * t + p1) + 0.04 * Math.sin(2 * t + p2));
    const px = cx + Math.cos(t) * r, py = cy + Math.sin(t) * r * 0.92;
    a === 0 ? x.moveTo(px, py) : x.lineTo(px, py);
  }
  x.closePath(); x.globalAlpha = 0.9; x.fill(); x.globalAlpha = 1;
  // puntini orbita
  for (let i = 0; i < 40; i++) {
    const a = rng() * Math.PI * 2, r = 30 + rng() * 100;
    x.fillStyle = 'rgba(255,255,255,.5)';
    x.beginPath(); x.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.92, 1.4, 0, 7); x.fill();
  }
  x.fillStyle = '#0b0b10'; x.beginPath(); x.arc(cx, cy, 16, 0, 7); x.fill();
  x.strokeStyle = '#fff'; x.lineWidth = 2; x.beginPath(); x.arc(cx, cy, 16, 0, 7); x.stroke();
  c.onclick = e => {
    const r = c.getBoundingClientRect();
    const dx = (e.clientX - r.left) / r.width * W - cx, dy = (e.clientY - r.top) / r.height * H - cy;
    if (Math.hypot(dx, dy) > 135) return;
    let a = Math.atan2(dy, dx) + Math.PI / 2; if (a < 0) a += Math.PI * 2;
    const i = Math.round(a / (Math.PI * 2) * GENRES.length) % GENRES.length;
    keepPlaying(() => {
      S.style = GENRES[i][0]; S.blend = null; S.name = ''; S.libId = null; S.chordOv = {}; S.leadExtra = []; S.leadDel.clear();
      S.timbres = null; S.mix = defMix(); buildSong(); render();
    });
  };
}

// ---------- GENRES ----------
const GBLURB = {
  trap: '808 profondi · hat a terzine', drill: 'slide 808 · snare fuori griglia',
  disco: 'bounce funky a 110 BPM', pluggnb: 'campane sparse · accordi jazzy',
  house: 'cassa in quattro · piano', boombap: 'swing polveroso · soul',
  cinematic: 'archi e ottoni epici', soul: 'tasti morbidi · caldo',
};
function vGenres() {
  $('screen').innerHTML = topBar('Style', { right: `<button class="iconbtn" id="styleX">✕</button>` }) + `
  <div class="seg bigseg"><button id="toFeel">Feel</button><button class="on">Genres</button></div>
  <div class="row between"><h2 class="hero2" style="margin:0">Choose genres.<br>Make music.</h2>
    <button class="pill${S.blend ? ' on' : ''}" id="blendPill">${S.blend ? `Blend (${S.blend.length})` : '+ Blend'}</button></div>
  <div class="search"><input id="gSearch" placeholder="Search genres" value="${S._gq || ''}"></div>
  ${S.blend ? `<p class="dim">Tocca i generi per aggiungerli al mix — il loop nasce dalla fusione.</p>` : ''}
  <div class="grid2" id="gGrid"></div>
  <div class="row sticky"><button class="chip big2" id="newVar2">✨ New variation</button>
    <button class="cta big2" id="useLoop2">Use this loop</button></div>`;
  const draw = () => {
    const q = ($('gSearch').value || '').toLowerCase();
    $('gGrid').innerHTML = GENRES.filter(g => (g[1] + g[2] + (GBLURB[g[0]] || '')).toLowerCase().includes(q))
      .map(g => {
        const sel = S.blend ? S.blend.includes(g[0]) : g[0] === S.style;
        return `<div class="gcard${sel ? ' on' : ''}${sel && S.blend ? ' blend' : ''}" data-g="${g[0]}">
        <span class="dot" style="background:${TCOL[Object.keys(TCOL)[GENRES.indexOf(g) % 4]]}"></span>
        <div><b>${g[1]}</b><small>${GBLURB[g[0]]}</small></div></div>`;
      }).join('');
    $('gGrid').querySelectorAll('.gcard').forEach(el => el.onclick = () => keepPlaying(() => {
      const g = el.dataset.g;
      if (S.blend) {
        const i = S.blend.indexOf(g);
        if (i >= 0) S.blend.splice(i, 1); else S.blend.push(g);
        if (!S.blend.length) S.blend = null; else S.style = S.blend[0];
      } else S.style = g;
      S.name = ''; S.libId = null; S.chordOv = {}; S.leadExtra = []; S.leadDel.clear();
      S.timbres = null; S.mix = defMix(); buildSong(); render();
    }));
  };
  $('gSearch').oninput = draw;
  draw();
  $('blendPill').onclick = () => { S.blend = S.blend ? null : [S.style]; render(); };
  $('styleX').onclick = () => go('create');
  $('toFeel').onclick = () => { S.view = 'style'; render(); };
  $('newVar2').onclick = () => keepPlaying(() => { newVariation(); buildSong(); render(); });
  $('useLoop2').onclick = () => go('create');
}

// ---------- SHAPE ----------
function vShape() {
  const tabs = [['notes', 'Notes'], ['sound', 'Sound'], ['feel', 'Feel']];
  $('screen').innerHTML = topBar(S.name, {
    sub: `${S.key.replace('1', '')} ${S.mode} · ${effBpm()} BPM · ${S.song.totalBars} bars`,
    right: `<button class="iconbtn" id="pianoGo">🎹</button><button class="iconbtn"><span class="playIco">▶</span></button>`,
  }) + `<div class="seg bigseg">${tabs.map(([k, l]) => `<button data-st="${k}" class="${S.shapeTab === k ? 'on' : ''}">${l}</button>`).join('')}</div>
  <div id="shapeBody"></div>`;
  wireBack('create');
  $('pianoGo').onclick = () => go('piano', 'shape');
  document.querySelectorAll('.seg [data-st]').forEach(b => b.onclick = () => { S.shapeTab = b.dataset.st; render(); });
  document.querySelectorAll('#screen .playIco').forEach(el => { const b = el.closest('button'); if (b) b.onclick = () => { S.playing ? stopPlay() : playSong(); }; });
  ({ notes: sNotes, sound: sSound, feel: sFeel })[S.shapeTab]();
}
function sNotes() {
  const set = chordSet();
  const per = 16, pages = Math.ceil(S.song.totalBars / per);
  S.chordPage = Math.min(S.chordPage || 0, pages - 1);
  const b0 = S.chordPage * per;
  const el = $('shapeBody');
  el.innerHTML = `<p class="dim center">TAP A CELL TO REGENERATE</p>
    <div class="row between"><span class="dim">Chords</span>
    <select id="libSel">${['auto', ...Object.keys(LIBS)].map(k => `<option value="${k}"${k === S.chordLib ? ' selected' : ''}>${k === 'auto' ? 'auto (' + progName() + ')' : k}</option>`).join('')}</select>
    <span class="dim">${Math.min(b0 + per, S.song.totalBars)}/${S.song.totalBars}</span></div>
    <div class="grid8">` + S.song.barChords.slice(b0, b0 + per).map((ci, j) => {
      const bar = b0 + j, cols = ['#ffc93c', '#3ddc84', '#ff5a5a', '#4aa8ff'];
      return `<div class="cell" data-bar="${bar}" style="background:${cols[ci % 4]}22;border-color:${cols[ci % 4]}">${chordShort(set[ci % set.length])}</div>`;
    }).join('') + `</div>
    <div class="row center"><button class="chip" id="pgPrev">‹</button><span class="dim">${S.chordPage + 1}/${pages}</span><button class="chip" id="pgNext">›</button></div>
    <div class="row between"><span class="dim">REGENERATE WITH</span>
    <select id="rwSel">${Object.keys(LIBS).map(k => `<option value="${k}">${k}</option>`).join('')}</select></div>
    <button class="cta big" id="extCrop">Extend &amp; Crop</button>`;
  $('libSel').onchange = e => keepPlaying(() => { S.chordLib = e.target.value; S.chordOv = {}; buildSong(); render(); });
  $('pgPrev').onclick = () => { S.chordPage = (S.chordPage + pages - 1) % pages; render(); };
  $('pgNext').onclick = () => { S.chordPage = (S.chordPage + 1) % pages; render(); };
  el.querySelectorAll('.cell').forEach(cell => cell.onclick = () => {
    pushUndo();
    const bar = +cell.dataset.bar, set2 = chordSet();
    S.chordOv[bar] = ((S.chordOv[bar] ?? S.song.barChords[bar]) + 1) % set2.length;
    buildSong(); render();
  });
  $('rwSel').onchange = e => keepPlaying(() => { S.chordLib = e.target.value; S.chordOv = {}; buildSong(); render(); });
  $('extCrop').onclick = () => go('song', 'shape');
}
function sSound() {
  const el = $('shapeBody');
  const tb = timbresFor();
  el.innerHTML = `<div class="mix">` + TRACKS.map(t => {
    const m = S.mix[t], opts = TIMBRES[t];
    const cur = t === 'drums' ? (tb.kit || 'Kit A') : tb[t];
    const db = m.g <= 0.01 ? '-inf' : (20 * Math.log10(m.g)).toFixed(1) + ' dB';
    return `<div class="strip"><div class="dial">🎛</div>
      <button class="chip tiny" data-pre="${t}">${cur}</button>
      <button class="chip tiny${m.fx ? ' on' : ''}" data-fx="${t}">FX</button>
      <span class="db">${db}</span>
      <input type="range" class="vfader" data-fd="${t}" min="0" max="150" value="${Math.round(m.g * 100)}">
      <button class="mini${m.m ? ' off' : ''}" data-mute="${t}">M</button>
      <span class="tlab" style="background:${TCOL[t]}">${t[0].toUpperCase() + t.slice(1)}</span></div>`;
  }).join('') + `<div class="strip"><div class="dial">🎚</div>
      <button class="chip tiny">Out</button>
      <button class="chip tiny${S.mix.master.clip ? ' on' : ''}" id="clipT">Clip</button>
      <span class="db">${(20 * Math.log10(Math.max(0.01, S.mix.master.g))).toFixed(1)} dB</span>
      <input type="range" class="vfader" id="mGain" min="0" max="125" value="${Math.round(S.mix.master.g * 100)}">
      <button class="mini" disabled> </button>
      <span class="tlab" style="background:#888">Master</span></div></div>
  <p class="dim center">TAP = anteprima · i fader mixano in tempo reale</p>`;
  el.querySelectorAll('[data-pre]').forEach(b => b.onclick = () => {
    const t = b.dataset.pre, opts = TIMBRES[t], tb2 = timbresFor();
    const cur = t === 'drums' ? (tb2.kit || 'Kit A') : tb2[t];
    const nx = opts[(opts.indexOf(cur) + 1) % opts.length];
    if (!S.timbres) S.timbres = { bass: tb2.bass, lead: tb2.lead, chords: tb2.chords, kit: tb2.kit };
    if (t === 'drums') S.timbres.kit = nx; else S.timbres[t] = nx;
    render();
  });
  el.querySelectorAll('[data-fx]').forEach(b => b.onclick = () => {
    const t = b.dataset.fx; S.mix[t].fx ^= 1;
    if (ENG) ENG.setVerb(t, S.mix[t].fx ? (STYLE_SOUND[S.style].verb ?? 0.16) : 0);
    render();
  });
  el.querySelectorAll('[data-fd]').forEach(f => f.oninput = () => {
    const t = f.dataset.fd, g = +f.target.value / 100;
    S.mix[t].g = g;
    f.closest('.strip').querySelector('.db').textContent = g <= 0.01 ? '-inf' : (20 * Math.log10(g)).toFixed(1) + ' dB';
    if (ENG) { ENG.setBase(t, g); if (!S.mix[t].m) ENG.setGain(t, g); }
  });
  el.querySelectorAll('[data-mute]').forEach(b => b.onclick = () => {
    const t = b.dataset.mute; S.mix[t].m ^= 1;
    if (ENG) ENG.setGain(t, S.mix[t].m ? 0 : S.mix[t].g);
    render();
  });
  $('clipT').onclick = () => { S.mix.master.clip ^= 1; render(); toast(S.mix.master.clip ? 'Clipper on' : 'Clipper off (serve riavvio play)'); };
  $('mGain').oninput = e => {
    S.mix.master.g = +e.target.value / 100;
    e.target.closest('.strip').querySelector('.db').textContent = (20 * Math.log10(Math.max(0.01, S.mix.master.g))).toFixed(1) + ' dB';
    if (ENG && ENG.setMaster) ENG.setMaster(S.mix.master.g);
  };
  el.querySelectorAll('.strip').forEach(s => s.onclick = e => {
    if (e.target.closest('button, input, select')) return;
    const t = ['drums', 'bass', 'chords', 'lead'][[...el.querySelectorAll('.strip')].indexOf(s)];
    if (!t) return;
    if (S.playing) stopPlay();
    previewTrack(t);
  });
}
let previewTimer = null;
function previewTrack(t) {
  const c = actx();
  const eng = createEngine(c, { volume: S.settings.volume, verb: S.settings.verb, clipper: true });
  eng.reset(); applyMix(eng);
  const tb = timbresFor();
  const bpm = effBpm(), spt = 60 / bpm / 480;
  const evs = allEvents().filter(e => e.track === t).slice(0, 24);
  if (!evs.length) { toast('Traccia vuota'); return; }
  const t0 = c.currentTime + 0.05;
  evs.forEach((e, i) => eng.voice(S.style, e.track, e, t0 + i * spt * 4, e.dur * spt, tb));
  toast(t[0].toUpperCase() + t.slice(1) + ' ▶');
}
function sFeel() {
  const el = $('shapeBody');
  el.innerHTML = `<p class="dim">TEMPO &amp; KEY · LOCK TO KEEP ON GENERATE</p>
  <div class="card"><div class="srow"><span>Tempo</span><b>${effBpm()} BPM</b>
    <button class="chip" id="tMinus">−</button><button class="chip" id="tPlus">+</button></div>
  <div class="srow"><span>Key</span><b>${S.key.replace('1', '')} ${S.mode}</b>
    <button class="chip" id="kMinus">−</button><button class="chip" id="kPlus">+</button></div></div>
  <p class="dim">GROOVE</p>
  <div class="card"><div class="srow"><span>Swing</span><b>${S.swing}%</b>
    <button class="chip${S.swing > 50 ? ' on' : ''}" id="swT">16th</button></div>
    <div class="dots">${[50, 54, 58, 62].map(v => `<span class="dot" data-sw="${v}" style="background:${v <= S.swing ? ['#4aa8ff', '#ff5a5a', '#3ddc84', '#ffc93c'][[50, 54, 58, 62].indexOf(v)] : '#333'}"></span>`).join('')}</div>
  <div class="srow"><span>Humanize</span><b>${S.human}%</b>
    <button class="chip${S.human > 0 ? ' on' : ''}" id="huT">✍</button></div>
    <div class="dots">${[0, 25, 50, 75].map(v => `<span class="dot" data-hu="${v}" style="background:${v <= S.human && S.human > 0 ? ['#4aa8ff', '#ff5a5a', '#3ddc84', '#ffc93c'][[0, 25, 50, 75].indexOf(v)] : '#333'}"></span>`).join('')}</div></div>`;
  if (!S._bpmOv) S._bpmOv = effBpm();
  const setTempo = d => keepPlaying(() => { S._bpmOv = Math.min(180, Math.max(60, S._bpmOv + d)); S.song.bpm = S._bpmOv; render(); });
  $('tMinus').onclick = () => setTempo(-1);
  $('tPlus').onclick = () => setTempo(1);
  const roots = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const stepKey = d => keepPlaying(() => {
    const i = (roots.indexOf(S.key.replace('1', '')) + d + 12) % 12;
    S.key = roots[i] + '1'; buildSong(); render();
  });
  $('kMinus').onclick = () => stepKey(-1);
  $('kPlus').onclick = () => stepKey(1);
  $('swT').onclick = () => { S.swing = S.swing > 50 ? 50 : 56; render(); };
  $('huT').onclick = () => { S.human = S.human > 0 ? 0 : 25; render(); };
  el.querySelectorAll('[data-sw]').forEach(dd => dd.onclick = () => { S.swing = +dd.dataset.sw; render(); });
  el.querySelectorAll('[data-hu]').forEach(dd => dd.onclick = () => { S.human = +dd.dataset.hu; render(); });
}

// ---------- PIANO ----------
function vPiano() {
  $('screen').innerHTML = topBar('Piano Roll', {
    right: `<button class="iconbtn" id="undoB">↩</button><button class="iconbtn" id="redoB">↪</button><button class="iconbtn"><span class="playIco">▶</span></button>`,
  }) + `<div class="pills">${TRACKS.map(t => `<button class="pill2${S.show[t] ? ' on' : ''}" data-tr="${t}" style="${S.show[t] ? `border-color:${TCOL[t]};color:${TCOL[t]}` : ''}">${t[0].toUpperCase() + t.slice(1)}</button>`).join('')}</div>
  <div id="rollWrap"><canvas id="roll"></canvas></div>
  <div class="row between"><div class="seg sm">
    <button data-pm="draw" class="${S.pianoMode === 'draw' ? 'on' : ''}">✏ Draw</button>
    <button data-pm="select" class="${S.pianoMode === 'select' ? 'on' : ''}">Select</button></div>
    <button class="chip" id="regenLead">🎲 Regen</button>
    <div class="seg sm"><button id="zOut">−</button><button id="zIn">+</button></div></div>`;
  wireBack('shape');
  document.querySelectorAll('#screen .playIco').forEach(el => { const b = el.closest('button'); if (b) b.onclick = () => { S.playing ? stopPlay() : playSong(); }; });
  $('undoB').onclick = doUndo;
  $('redoB').onclick = doRedo;
  document.querySelectorAll('[data-tr]').forEach(b => b.onclick = () => { S.show[b.dataset.tr] ^= 1; render(); });
  document.querySelectorAll('[data-pm]').forEach(b => b.onclick = () => { S.pianoMode = b.dataset.pm; render(); });
  $('regenLead').onclick = () => {
    pushUndo();
    S.leadExtra = []; S.leadDel.clear();
    S.song.tracks.lead = genMemorable(nameToMidi(S.key), S.mode, mulberry32(S.seed * 31 + 1), 4);
    buildSong(); render();
  };
  $('zOut').onclick = () => { S.pxStep = Math.max(4, S.pxStep - 2); render(); };
  $('zIn').onclick = () => { S.pxStep = Math.min(14, S.pxStep + 2); render(); };
  drawRoll();
}
function drawOverlays() {
  if (S.view === 'piano' && $('roll')) drawRoll();
  if (S.view === 'song' && $('secCanvas')) drawSecs();
}

// ---------- piano roll drawing ----------
function drawRoll() {
  const c = $('roll'); if (!c) return;
  const evs = allEvents().filter(e => S.show[e.track]);
  const pitched = evs.filter(e => !e.drum);
  if (!pitched.length) return;
  let lo = 99, hi = 0;
  for (const e of pitched) { lo = Math.min(lo, e.midi); hi = Math.max(hi, e.midi); }
  lo -= 1; hi += 1;
  const PX = S.pxStep, ROWH = 12, top = 26, drumH = 34;
  const H = top + (hi - lo + 1) * ROWH + drumH + 8;
  const totalSteps = S.song.totalBars * 16, W = totalSteps * PX;
  c.width = W; c.height = H; c.style.width = W + 'px';
  const x = c.getContext('2d');
  x.fillStyle = '#101016'; x.fillRect(0, 0, W, H);
  // chord lane
  const set = chordSet();
  x.font = 'bold 11px system-ui'; x.textAlign = 'left';
  for (let b = 0; b < S.song.totalBars; b++) {
    const ci = S.song.barChords[b] % set.length;
    x.fillStyle = b % 2 ? '#1a1a24' : '#14141c';
    x.fillRect(b * 16 * PX, 0, 16 * PX, 18);
    if (PX >= 6 || b % 2 === 0) { x.fillStyle = '#b0b0bb'; x.fillText(chordShort(set[ci]), b * 16 * PX + 3, 13); }
    x.strokeStyle = '#2a2a35'; x.beginPath(); x.moveTo(b * 16 * PX, 0); x.lineTo(b * 16 * PX, H); x.stroke();
  }
  x.strokeStyle = '#222'; x.beginPath(); x.moveTo(0, top - 1); x.lineTo(W, top - 1); x.stroke();
  const yOf = m => top + (hi - m) * ROWH;
  const COL = { lead: '#ffc93c', chords: '#3ddc84', bass: '#ff5a5a' };
  for (const e of pitched) {
    x.fillStyle = COL[e.track] || '#fff';
    x.fillRect(Math.floor(e.tick / STEP) * PX, yOf(e.midi), Math.max(2, e.dur / STEP * PX - 1), ROWH - 2);
  }
  x.fillStyle = '#4aa8ff';
  for (const e of evs.filter(e => e.drum && S.show.drums)) {
    x.fillRect(Math.floor(e.tick / STEP) * PX, H - drumH + (e.midi % 12), 3, 3);
  }
  if (S.playing) {
    const rg = loopRange();
    const base = rg ? rg.b0 * 16 * STEP : 0;
    const px = ((S.playPos * (rg ? (rg.b1 - rg.b0) * 16 * STEP : S.song.totalBars * 16 * STEP)) / STEP) * PX;
    x.fillStyle = '#fff'; x.fillRect(px, 0, 2, H);
    void base;
  }
  c.onclick = ev => {
    const r = c.getBoundingClientRect();
    const step = Math.floor((ev.clientX - r.left) / PX);
    if (step < 0 || step >= totalSteps) return;
    const midi = hi - Math.floor((ev.clientY - r.top - top) / ROWH);
    if (midi < lo || midi > hi) return;
    pushUndo();
    const snapped = snapToScale(midi - keyOffset(), nameToMidi(S.song.tonic), S.mode) + keyOffset();
    const tick = step * STEP, off = keyOffset();
    const xi = S.leadExtra.findIndex(n => Math.abs(n.tick - tick) < STEP && Math.abs(n.midi - snapped) <= 1);
    if (xi >= 0) { S.leadExtra.splice(xi, 1); buildSong(); render(); return; }
    const base = S.song.tracks.lead.find(n => !S.leadDel.has(n.tick + ':' + n.midi) && Math.abs(n.tick - tick) < STEP && Math.abs(n.midi + off - snapped) <= 1);
    if (base) { if (S.pianoMode === 'select' || true) S.leadDel.add(base.tick + ':' + base.midi); }
    else if (S.pianoMode === 'draw') S.leadExtra.push({ midi: snapped, tick, dur: 2 * STEP, vel: 85 });
    buildSong(); render();
  };
}

// ---------- ARRANGE (structure) ----------
function vArrange() {
  $('screen').innerHTML = topBar('Turn your loop into a song', {}) + `
  <p class="dim">Keep your loop. Give it a beginning, a journey and an ending.</p>
  <div class="card"><b>Generate structure</b><div class="blocks purp" id="blkGen"></div>
    <p class="dim">Let midigen shape your loop into a full song <span class="load" id="goGen">→</span></p></div>
  <div class="card"><b>Use premade template</b>
    <div class="row"><select id="tplSel">${['one-loop', 'pop', 'trap', 'edm'].map(t => `<option${t === S.tpl && !S.sections ? ' selected' : ''}>${t}</option>`).join('')}</select></div>
    <div class="blocks teal" id="blkTpl"></div>
    <p class="dim">Choose a song shape and place your loops <span class="load" id="goT">→</span></p></div>
  <div class="card"><b>Build it</b><div><button class="cta big" id="buildIt">+ Build</button></div></div>`;
  wireBack('create');
  const paint = (el, secs) => {
    if (!secs) { el.innerHTML = '<span class="dim">…</span>'; return; }
    el.innerHTML = secs.map(s => `<span class="blk" style="width:${Math.max(8, s.bars * 3)}px" title="${s.name} ${s.bars}b"></span>`).join('');
  };
  paint($('blkGen'), byEarCache());
  paint($('blkTpl'), template($('tplSel').value, effBpm() <= 90));
  $('tplSel').onchange = () => paint($('blkTpl'), template($('tplSel').value, effBpm() <= 90));
  const build = secs => keepPlaying(() => { S.sections = JSON.parse(JSON.stringify(secs)); S.tpl = null; S.selSection = 0; buildSong(); go('song', 'arrange'); });
  $('goGen').onclick = () => build(byEarCache());
  $('goT').onclick = () => build(template($('tplSel').value, effBpm() <= 90));
  $('buildIt').onclick = () => build(S.sections || template(S.tpl || 'trap', effBpm() <= 90));
}
let _byEar = null;
function byEarCache() {
  if (!_byEar || _byEar.seed !== S.seed) _byEar = { seed: S.seed, secs: byEar(6, mulberry32(S.seed * 13 + 5)) };
  return _byEar.secs;
}

// ---------- SONG (sections) ----------
function vSong() {
  const secs = S.song.sections;
  let b = 0;
  const ranges = secs.map(s => { const r = { b0: b, b1: b + s.bars }; b += s.bars; return r; });
  const inLib = S.libId && S.lib.some(e => e.id === S.libId);
  $('screen').innerHTML = `
  <div class="top"><div><div class="name">${S.name}</div>
    <div class="sub">${inLib ? '✓ In Library' : 'Not in library'} · ${styleLabel()}</div></div>
    <div class="sp"></div><button class="iconbtn" id="libT">▾</button></div>
  <p class="dim">LOOPS · TAP TO LOAD ONE</p>
  <div class="row"><div class="loopart"><canvas id="loopCv" width="64" height="64"></canvas></div>
    <div><b>Loop ${String.fromCharCode(65 + (S.selSection % 26))}</b><br><span class="dim">${secs[S.selSection].name} · ${secs[S.selSection].bars} bars</span></div>
    <div class="sp"></div><button class="iconbtn" id="songPlay"><span class="playIco">▶</span></button></div>
  <p class="dim">ARRANGEMENT · <span id="posT">${fmtTime(S.playPos * songSec())}</span> / ${fmtTime(songSec())}</p>
  <div class="card"><canvas id="secCanvas" width="340" height="120"></canvas></div>
  <p class="dim">Tap a section to loop it, play to preview.</p>
  <div class="row"><button class="cta big2" id="playLoop">Play Loop</button><button class="chip big2" id="playSong">Play Song</button></div>
  <div class="row"><button class="chip" id="splitSec">Split</button><button class="chip" id="regenSec">Regenerate</button><button class="chip" id="delSec">🗑</button></div>
  <div class="row"><button class="chip big2" id="toShape">🎚 Shape</button><button class="cta big2" id="toExport">📤 Export</button></div>`;
  wireBack('create');
  drawLoopArt();
  drawSecs();
  $('libT').onclick = () => {
    if (inLib) { S.lib = S.lib.filter(e => e.id !== S.libId); S.libId = null; persistLib(); toast('Removed from Library'); }
    else { const e = { id: 'l' + Date.now(), ...snap() }; S.lib.unshift(e); S.libId = e.id; persistLib(); toast('Saved to Library'); }
    render();
  };
  $('songPlay').onclick = () => { S.playing ? stopPlay() : playSong(); };
  document.querySelectorAll('#screen .playIco').forEach(el => { const btn = el.closest('button'); if (btn && btn.id !== 'songPlay') btn.onclick = () => { S.playing ? stopPlay() : playSong(); }; });
  $('playLoop').onclick = () => { S.loopMode = true; playSong(); };
  $('playSong').onclick = () => { S.loopMode = false; playSong(); };
  $('splitSec').onclick = () => keepPlaying(() => {
    ensureCustom();
    const i = S.selSection, s = S.sections[i];
    if (s.bars < 2) { toast('Troppo corta'); return; }
    const h1 = Math.ceil(s.bars / 2), h2 = s.bars - h1;
    S.sections.splice(i, 1, { name: s.name + 'a', bars: h1, on: { ...s.on } }, { name: s.name + 'b', bars: h2, on: { ...s.on } });
    buildSong(); render();
  });
  $('regenSec').onclick = () => keepPlaying(() => { newVariation(); buildSong(); render(); });
  $('delSec').onclick = () => keepPlaying(() => {
    ensureCustom();
    if (S.sections.length <= 1) { toast('Ultima sezione'); return; }
    S.sections.splice(S.selSection, 1);
    S.selSection = Math.max(0, S.selSection - 1);
    buildSong(); render();
  });
  $('toShape').onclick = () => go('shape', 'song');
  $('toExport').onclick = () => go('export', 'song');
  void ranges;
}
function ensureCustom() {
  if (!S.sections) S.sections = JSON.parse(JSON.stringify(S.song.sections));
  _byEar = null;
}
function drawLoopArt() {
  const c = $('loopCv'); if (!c) return;
  const x = c.getContext('2d');
  x.clearRect(0, 0, 64, 64);
  const cols = ['#ffc93c', '#3ddc84', '#4aa8ff'];
  cols.forEach((col, i) => {
    x.beginPath(); x.arc(32, 32, 26 - i * 8, 0, 7);
    x.strokeStyle = col; x.lineWidth = 3; x.setLineDash([5, 4]); x.stroke();
  });
  x.setLineDash([]);
}
function drawSecs() {
  const c = $('secCanvas'); if (!c) return;
  const x = c.getContext('2d'), W = c.width, H = c.height;
  x.clearRect(0, 0, W, H);
  const secs = S.song.sections, total = S.song.totalBars;
  const bw = W / total;
  let bx = 0;
  secs.forEach((s, i) => {
    const on = Object.values(s.on).filter(Boolean).length;
    const cols = ['#3ddc84', '#ffc93c', '#ff5a5a', '#4aa8ff'];
    x.fillStyle = cols[on % 4];
    x.globalAlpha = i === S.selSection ? 1 : 0.55;
    const w = s.bars * bw;
    x.fillRect(bx + 1, 10, w - 2, H - 20);
    x.globalAlpha = 1;
    if (i === S.selSection) { x.strokeStyle = '#fff'; x.lineWidth = 2; x.strokeRect(bx + 1, 10, w - 2, H - 20); }
    bx += w;
  });
  if (S.playing) {
    const rg = loopRange();
    const base = rg ? rg.b0 / total : 0;
    const span = rg ? (rg.b1 - rg.b0) / total : 1;
    x.fillStyle = '#fff'; x.fillRect((base + S.playPos * span) * W, 4, 2, H - 8);
  }
  c.onclick = e => {
    const r = c.getBoundingClientRect();
    const frac = (e.clientX - r.left) / r.width;
    let acc = 0;
    for (let i = 0; i < secs.length; i++) {
      acc += secs[i].bars / total;
      if (frac <= acc) { S.selSection = i; render(); break; }
    }
  };
  const pt = $('posT');
  if (pt) pt.textContent = fmtTime(S.playPos * songSec());
}

// ---------- EXPORT ----------
function vExport() {
  $('screen').innerHTML = topBar('Export', {}) + `
  <div class="center"><b>${S.name}</b><br><span class="dim">${styleLabel()} · ${S.key.replace('1', '')} ${S.mode}, ${effBpm()} BPM</span></div>
  <div class="seg bigseg"><button data-r="full" class="${S.exportRange === 'full' ? 'on' : ''}">Full Song</button><button data-r="loop" class="${S.exportRange === 'loop' ? 'on' : ''}">One Loop</button></div>
  <div class="card center"><canvas id="expCv" width="120" height="120"></canvas><br>
    <button class="iconbtn big" id="expPlay"><span class="playIco">▶</span></button></div>
  <div class="card"><div class="row between"><span>🎵 Audio File</span>
    <button class="toggle${S.wantAudio ? ' on' : ''}" id="tAudio"></button></div>
    <p class="dim">Share with your friends or build a song around the audio sample.</p>
    <div class="row"><div class="seg sm" id="fmtSeg"><button data-f="mp3" class="${S.settings.audioFmt === 'mp3' ? 'on' : ''}">MP3</button><button data-f="wav" class="${S.settings.audioFmt === 'wav' ? 'on' : ''}">WAV</button></div>
      <span class="dim">MP3 leggero · WAV senza perdita</span></div>
    <div class="setrow" id="aSet" hidden><span>Reverb</span><input type="range" id="aVerb" min="0" max="100" value="${Math.round(S.settings.verb * 100)}"><span>Normalize</span><button class="toggle${S.normalize ? ' on' : ''}" id="tNorm"></button></div>
    <button class="linklike" id="aSetB">Settings</button></div>
  <div class="card"><div class="row between"><span>🎹 MIDI File</span>
    <button class="toggle${S.wantMidi ? ' on' : ''}" id="tMidi"></button></div>
    <p class="dim">Load midi file to a DAW to re-voice the instruments and make a full song.</p>
    <div class="setrow" id="mSet" hidden><span>Count-in</span><button class="toggle${S.countIn ? ' on' : ''}" id="tCount"></button></div>
    <button class="linklike" id="mSetB">Settings</button></div>
  <button class="cta giant" id="doExport">⬆ Export ${S.wantAudio && S.wantMidi ? '2 Files' : S.wantAudio ? 'Audio' : S.wantMidi ? 'MIDI' : '…'}</button>
  <div class="log" id="exportLog">Pronto.</div>`;
  wireBack('create');
  document.querySelectorAll('.seg [data-r]').forEach(b => b.onclick = () => { S.exportRange = b.dataset.r; render(); });
  $('expPlay').onclick = () => { S.playing ? stopPlay() : playSong(); };
  drawExpCv();
  $('tAudio').onclick = () => { S.wantAudio ^= 1; render(); };
  $('tMidi').onclick = () => { S.wantMidi ^= 1; render(); };
  $('aSetB').onclick = () => { $('aSet').hidden = !$('aSet').hidden; };
  $('mSetB').onclick = () => { $('mSet').hidden = !$('mSet').hidden; };
  const av = $('aVerb'); if (av) av.oninput = () => { S.settings.verb = +av.value / 100; persistSettings(); };
  const tn = $('tNorm'); if (tn) tn.onclick = () => { S.normalize ^= 1; tn.classList.toggle('on', !!S.normalize); };
  const tc = $('tCount'); if (tc) tc.onclick = () => { S.countIn ^= 1; tc.classList.toggle('on', !!S.countIn); };
  $('doExport').onclick = async () => {
    if (!S.wantAudio && !S.wantMidi) { toast('Seleziona almeno un file'); return; }
    if (S.wantMidi) exportMidi();
    if (S.wantAudio) await exportAudio();
  };
  document.querySelectorAll('#fmtSeg [data-f]').forEach(b => b.onclick = () => { S.settings.audioFmt = b.dataset.f; persistSettings(); render(); });
}
function drawExpCv() {
  const c = $('expCv'); if (!c) return;
  const x = c.getContext('2d');
  x.clearRect(0, 0, 120, 120);
  const cols = ['#ffc93c', '#3ddc84', '#4aa8ff'];
  cols.forEach((col, i) => {
    x.beginPath(); x.arc(60, 60, 50 - i * 14, 0, 7);
    x.strokeStyle = col; x.lineWidth = 5; x.setLineDash([8, 6]); x.stroke();
  });
  x.setLineDash([]);
}

// ---------- LIBRARY ----------
function vLibrary() {
  $('screen').innerHTML = `<div class="top"><div><div class="name">Library</div>
    <div class="sub">${S.lib.length} loop salvati · offline</div></div></div>
  <div id="libList">${S.lib.length ? S.lib.map(e => `
    <div class="rec" data-id="${e.id}"><div><b>${e.name}</b>
    <small>${e.style} · ${e.key.replace('1', '')} ${e.mode} · seed ${e.seed}</small></div>
    <button class="mini danger" data-del="${e.id}">✕</button></div>`).join('') : '<p class="dim">Vuota — premi Keep su un loop</p>'}</div>`;
  $('libList').querySelectorAll('.rec').forEach(row => row.onclick = ev => {
    const del = ev.target.closest('[data-del]');
    if (del) {
      ev.stopPropagation();
      S.lib = S.lib.filter(e => e.id !== del.dataset.del);
      if (S.libId === del.dataset.del) S.libId = null;
      persistLib(); render(); return;
    }
    const e = S.lib.find(x => x.id === row.dataset.id);
    if (e) { S.libId = e.id; applySnap(e); S.view = 'create'; render(); }
  });
}

// ---------- SETTINGS ----------
function openSettings() {
  const sh = $('sheet');
  sh.hidden = false;
  sh.innerHTML = `<div class="sheetCard"><b>Settings</b>
  <div class="srow"><span>Volume</span><input type="range" id="sVol" min="0" max="125" value="${Math.round(S.settings.volume * 100)}"></div>
  <div class="srow"><span>Reverb</span><input type="range" id="sVerb" min="0" max="100" value="${Math.round(S.settings.verb * 100)}"></div>
  <p class="dim">midigen · MIDI locale, zero cloud · BoduareLabs ©</p>
  <button class="cta big" id="sheetX">Chiudi</button></div>`;
  $('sVol').oninput = e => { S.settings.volume = +e.target.value / 100; persistSettings(); };
  $('sVerb').oninput = e => { S.settings.verb = +e.target.value / 100; persistSettings(); };
  $('sheetX').onclick = () => { sh.hidden = true; };
  sh.onclick = e => { if (e.target === sh) sh.hidden = true; };
}

// ---------- boot ----------
export function bootApp() {
  S.lib = loadJSON('midigen.lib.v1', []);
  S.settings = { volume: 0.9, verb: 0.16, audioFmt: 'mp3', ...loadJSON('midigen.set.v1', {}) };
  S.mix = defMix();
  shell();
  buildSong();
  pushRecent();
  render();
}
bootApp();

