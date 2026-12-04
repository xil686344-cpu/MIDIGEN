// midigen app — UI mobile sopra l'engine. I numeri generativi vengono dalle spec
// (docs/specs); nomi dei loop, colori e layout sono presentazionali (INTERPRETAZIONE).
import { nameToMidi, midiToName, snapToScale, mulberry32, TICKS_PER_STEP } from '../src/midigen/core.js';
import { chordTones, voiceSustained } from '../src/midigen/chords.js';
import { genMemorable } from '../src/midigen/melody.js';
import { TRAP_LOOPS, DRILL_COLORS, PLUGGNB_SHAPES, SOUL_LOOPS, DARK_LOOPS, WAVY_LOOPS, CINEMATIC_LOOPS, EMOTIONS } from '../src/midigen/progressions.js';
import { generateSong, STYLES } from '../src/midigen/index.js';
import { writeMidi } from '../src/midigen/smf.js';

const $ = id => document.getElementById(id);
const STEP = TICKS_PER_STEP; // 120
const ADJ = ['Midnight', 'Thrash', 'Sprightly', 'Velvet', 'Neon', 'Rusty', 'Golden', 'Hollow', 'Electric', 'Silent'];
const NOUN = ['Motion', 'Arc', 'Serenade', 'Drive', 'Bloom', 'Mirage', 'Circuit', 'Harbor', 'Fever', 'Atlas'];
const GENRES = [
  ['trap', 'Trap', '808 · hats · half-time'], ['drill', 'Drill', '3-3-2 · slide 808'],
  ['disco', 'Disco', '110 BPM · bounce'], ['pluggnb', 'PluggnB', '7/9 jazzy · sparse'],
  ['house', 'House', 'four-on-the-floor'], ['boombap', 'Boom Bap', 'swing · ghost'],
  ['cinematic', 'Cinematic', 'archi · ottoni'], ['soul', 'Soul', 'estese morbide'],
];
const normEmo = a => a.map(([root, q]) => ({ root, q }));
const LIBS = {
  trap: TRAP_LOOPS, drill: DRILL_COLORS, soul: SOUL_LOOPS, dark: DARK_LOOPS,
  wavy: WAVY_LOOPS, cinematic: CINEMATIC_LOOPS,
  joy: [{ name: 'joy', chords: normEmo([[0, 'min'], [8, 'maj'], [3, 'maj'], [5, 'min']]) }],
};
const QSUFFIX = { maj: '', min: 'm', dim: 'dim', aug: 'aug', sus2: 'sus2', sus4: 'sus4', 5: '5', 7: '7', m7: 'm7', maj7: 'maj7', 9: '9', m9: 'm9', add9: 'add9', madd9: 'm(add9)', '7#5': '7#5', '7b9': '7b9', '7#9': '7#9', 6: '6', m6: 'm6' };

const S = {
  style: 'trap', seed: 7, key: 'A1', mode: 'minor', bpmOv: null,
  swing: 50, human: 0, tpl: null, chordLib: 'auto', chordOv: {},
  leadExtra: [], leadDel: new Set(), mutes: {}, song: null,
  tab: 'create', show: { lead: 1, chords: 1, bass: 1, drums: 1 },
  playing: false, name: '',
};

// ---------- song ----------
function effBpm() { return S.bpmOv || (S.song && S.song.bpm); }
function keyOffset() { return nameToMidi(S.key) - nameToMidi(S.song.tonic); }
function chordSet() { return S.chordLib === 'auto' ? S.song.chordSet : LIBS[S.chordLib]; }
function chordShort(ch) { return midiToName(nameToMidi(S.song.tonic) + 12 + ch.root + keyOffset()).replace(/\d+$/, '') + (QSUFFIX[ch.q] ?? ch.q); }
function loopName(seed) { const r = mulberry32(seed); return ADJ[Math.floor(r() * ADJ.length)] + ' ' + NOUN[Math.floor(r() * NOUN.length)]; }

function buildSong() {
  S.song = generateSong(S.style, {
    seed: S.seed, tonic: S.key, mode: S.mode,
    tpl: S.tpl, mutes: S.mutes,
    chords: S.chordLib === 'auto' ? null : LIBS[S.chordLib],
  });
  S.song.barChords = S.song.barChords.map((c, i) => (S.chordOv[i] != null ? S.chordOv[i] % chordSet().length : c % chordSet().length));
  if (!S.name) S.name = loopName(S.seed);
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
// eventi finali: trasposizione + swing + humanize deterministico (DATO 12/16).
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
      else if (tname === 'drums') midi = e.midi; // drum kit fisso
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

// ---------- audio ----------
let AC = null, noiseBuf = null, schedTimer = null;
function actx() {
  if (!AC) {
    AC = new (window.AudioContext || window.webkitAudioContext)();
    noiseBuf = AC.createBuffer(1, AC.sampleRate, AC.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  return AC;
}
const mf = m => 440 * Math.pow(2, (m - 69) / 12);
function vKick(c, t, v) {
  const o = c.createOscillator(), g = c.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
  g.gain.setValueAtTime(0.9 * v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + 0.3);
}
function vNoise(c, t, v, type, freq, dur) {
  const s = c.createBufferSource(); s.buffer = noiseBuf;
  const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq;
  const g = c.createGain(); g.gain.setValueAtTime(0.5 * v, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  s.connect(f).connect(g).connect(c.destination); s.start(t); s.stop(t + dur + 0.02);
}
function vTone(c, t, midi, dur, v, type, cutoff) {
  const o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
  o.type = type; o.frequency.value = mf(midi); f.type = 'lowpass'; f.frequency.value = cutoff;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.4 * v, t + 0.02);
  g.gain.setValueAtTime(0.4 * v, t + Math.max(0.02, dur - 0.05)); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(f).connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
}
function scheduleEv(c, dest, e, t, durSec) {
  const v = e.vel / 100;
  if (e.drum) {
    if (e.midi === 36) vKick(c, t, v);
    else if (e.midi === 38) vNoise(c, t, v, 'bandpass', 1800, 0.18);
    else if (e.midi === 39) vNoise(c, t, v, 'bandpass', 2400, 0.22);
    else if (e.midi === 46) vNoise(c, t, v * 0.8, 'highpass', 7000, 0.3);
    else vNoise(c, t, v * 0.7, 'highpass', 7500, 0.06);
  } else if (e.track === 'bass') vTone(c, t, e.midi, durSec, v, 'triangle', 900);
  else if (e.track === 'chords') { vTone(c, t, e.midi, durSec, v * 0.7, 'sawtooth', 1200); }
  else vTone(c, t, e.midi, durSec, v, 'square', 2600);
}
function stopPlay() {
  if (schedTimer) clearInterval(schedTimer);
  schedTimer = null;
  if (AC) { AC.close().catch(() => {}); AC = null; }
  S.playing = false; updatePlayBtn();
}
function playSong() {
  stopPlay();
  const c = actx();
  const bpm = effBpm(), spt = 60 / bpm / 480; // sec per tick
  const evs = allEvents();
  const t0 = c.currentTime + 0.15;
  const endTick = evs.length ? evs[evs.length - 1].tick + 960 : 0;
  let i = 0;
  schedTimer = setInterval(() => {
    if (!AC) return;
    const ahead = c.currentTime + 0.6;
    while (i < evs.length && t0 + evs[i].tick * spt < ahead) {
      scheduleEv(c, null, evs[i], Math.max(t0, t0 + evs[i].tick * spt), evs[i].dur * spt);
      i++;
    }
    if (i >= evs.length && c.currentTime > t0 + endTick * spt + 0.5) stopPlay();
  }, 200);
  S.playing = true; updatePlayBtn();
}
function updatePlayBtn() { const b = $('playBtn'); if (b) b.textContent = S.playing ? '⏸' : '▶'; }

// ---------- export ----------
function download(url, name) { const a = document.createElement('a'); a.href = url; a.download = name; a.click(); }
function exportMidi() {
  const evs = allEvents();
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
  download(URL.createObjectURL(new Blob([bytes], { type: 'audio/midi' })), S.name.replace(/\s+/g, '-').toLowerCase() + '.mid');
  $('exportLog').textContent = `MIDI: ${bytes.length} B, ${effBpm()} BPM, eventi ${evs.length}`;
}
async function exportWav() {
  $('exportLog').textContent = 'Render audio…';
  const bpm = effBpm(), spt = 60 / bpm / 480;
  const evs = allEvents();
  const endSec = (evs.length ? evs[evs.length - 1].tick : 0) * spt + 1.5;
  const sr = 44100;
  const oc = new OfflineAudioContext(2, Math.ceil(endSec * sr), sr);
  noiseBuf = oc.createBuffer(1, sr, sr);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const keepAC = AC; AC = oc;
  const master = oc.createGain(); master.gain.value = 0.8; master.connect(oc.destination);
  // riusa i voice-builder sul contesto offline
  const realNoise = noiseBuf;
  for (const e of evs) {
    const t = e.tick * spt, dur = e.dur * spt, v = e.vel / 100;
    if (e.drum) {
      if (e.midi === 36) vKick(oc, t, v);
      else if (e.midi === 38) vNoise(oc, t, v, 'bandpass', 1800, 0.18);
      else if (e.midi === 39) vNoise(oc, t, v, 'bandpass', 2400, 0.22);
      else if (e.midi === 46) vNoise(oc, t, v * 0.8, 'highpass', 7000, 0.3);
      else vNoise(oc, t, v * 0.7, 'highpass', 7500, 0.06);
    } else if (e.track === 'bass') vTone(oc, t, e.midi, dur, v, 'triangle', 900);
    else if (e.track === 'chords') vTone(oc, t, e.midi, dur, v * 0.7, 'sawtooth', 1200);
    else vTone(oc, t, e.midi, dur, v, 'square', 2600);
  }
  const buf = await oc.startRendering();
  AC = keepAC;
  download(URL.createObjectURL(new Blob([encodeWav(buf)], { type: 'audio/wav' })), S.name.replace(/\s+/g, '-').toLowerCase() + '.wav');
  $('exportLog').textContent = `WAV: ${endSec.toFixed(1)}s, 44.1kHz stereo`;
}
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

// ---------- UI ----------
const TABS = [['create', '✨', 'Create'], ['shape', '🎚', 'Shape'], ['chords', '🎹', 'Chords'], ['arrange', '🧱', 'Arrange'], ['piano', '🎼', 'Piano'], ['export', '📤', 'Export']];
function shell() {
  document.body.innerHTML = `<div id="app">
    <div class="top"><div><div class="name" id="loopName"></div><div class="sub" id="loopSub"></div></div>
    <div class="sp"></div><button class="cta" id="topExport">Export</button><button class="iconbtn" id="playBtn">▶</button></div>
    <div id="screen"></div><nav class="nav" id="nav"></nav></div>`;
  $('nav').innerHTML = TABS.map(([k, ic, lb]) => `<button data-t="${k}"><span>${ic}</span>${lb}</button>`).join('');
  $('nav').onclick = e => { const b = e.target.closest('button'); if (b) { S.tab = b.dataset.t; render(); } };
  $('playBtn').onclick = () => (S.playing ? stopPlay() : playSong());
  $('topExport').onclick = () => { S.tab = 'export'; render(); };
}
function render() {
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('on', b.dataset.t === S.tab));
  const sg = S.song;
  $('loopName').textContent = S.name;
  $('loopSub').textContent = `${sg.style} · ${S.key.replace('1', '')} ${S.mode} · ${effBpm()} BPM · ${sg.totalBars} bar`;
  updatePlayBtn();
  ({ create: vCreate, shape: vShape, chords: vChords, arrange: vArrange, piano: vPiano, export: vExport })[S.tab]();
}
// --- create ---
function vCreate() {
  $('screen').innerHTML = `<div class="card"><h3>Genere</h3><div class="chips">` +
    GENRES.map(([k, lb, d]) => `<button class="chip${k === S.style ? ' on' : ''}" data-g="${k}">${lb}<small>${d}</small></button>`).join('') +
    `</div></div>
    <div class="card"><h3>Feel</h3><p>Tocca la ruota per saltare al genere più vicino.</p><canvas id="wheel" width="300" height="300"></canvas></div>
    <div class="card"><div class="row">
      <button class="cta" id="genBtn">✨ Generate</button>
      <button class="chip" id="keepBtn">🔒 Keep: seed ${S.seed}</button>
    </div><p style="margin-top:8px">Seed ${S.seed} · ${S.song.prog} · ${S.song.tracks.lead.length} note lead</p></div>`;
  $('screen').querySelectorAll('[data-g]').forEach(b => b.onclick = () => { S.style = b.dataset.g; S.name = ''; S.chordOv = {}; S.leadExtra = []; S.leadDel.clear(); buildSong(); render(); });
  $('genBtn').onclick = () => { S.seed = 1 + Math.floor(Math.random() * 9999); S.name = ''; buildSong(); render(); };
  drawWheel();
}
function drawWheel() {
  const c = $('wheel'), x = c.getContext('2d'), R = 140, cx = 150, cy = 150;
  for (let a = 0; a < 360; a += 2) {
    x.beginPath(); x.moveTo(cx, cy);
    x.arc(cx, cy, R, (a - 90) * Math.PI / 180, (a - 88) * Math.PI / 180);
    x.fillStyle = `hsl(${a},80%,55%)`; x.fill();
  }
  x.fillStyle = '#0d0d12'; x.beginPath(); x.arc(cx, cy, 62, 0, 7); x.fill();
  GENRES.forEach(([k, lb], i) => {
    const a = (i / GENRES.length) * Math.PI * 2 - Math.PI / 2;
    x.fillStyle = '#fff'; x.font = '11px system-ui'; x.textAlign = 'center';
    x.fillText(lb, cx + Math.cos(a) * 102, cy + Math.sin(a) * 102 + 4);
  });
  c.onclick = e => {
    const r = c.getBoundingClientRect();
    const dx = (e.clientX - r.left) * (300 / r.width) - cx, dy = (e.clientY - r.top) * (300 / r.height) - cy;
    let a = Math.atan2(dy, dx) + Math.PI / 2; if (a < 0) a += Math.PI * 2;
    const i = Math.round(a / (Math.PI * 2) * GENRES.length) % GENRES.length;
    S.style = GENRES[i][0]; S.name = ''; S.chordOv = {}; S.leadExtra = []; S.leadDel.clear(); buildSong(); render();
  };
}
// --- shape ---
const ROOTS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
function vShape() {
  $('screen').innerHTML = `<div class="card"><h3>Tempo · tonalità · swing</h3><p>Swing oltre 66% zoppica: usa terzine (spec 12).</p>
    <div class="sliderow"><span>Tempo</span><input type="range" id="bpmR" min="60" max="180" value="${effBpm()}"><b id="bpmV">${effBpm()}</b></div>
    <div class="row"><label>Key <select id="keySel">${ROOTS.map(r => `<option${r + '1' === S.key ? ' selected' : ''}>${r}1</option>`).join('')}</select></label>
    <label>Modo <select id="modeSel"><option value="minor"${S.mode === 'minor' ? ' selected' : ''}>minore</option><option value="major"${S.mode === 'major' ? ' selected' : ''}>maggiore</option></select></label></div>
    <div class="sliderow"><span>Swing</span><input type="range" id="swR" min="50" max="66" value="${S.swing}"><b id="swV">${S.swing}%</b></div>
    <div class="sliderow"><span>Humanize</span><input type="range" id="huR" min="0" max="100" value="${S.human}"><b id="huV">${S.human}%</b></div>
    </div>`;
  $('bpmR').oninput = e => { S.bpmOv = +e.target.value; $('bpmV').textContent = S.bpmOv; render(); };
  $('swR').oninput = e => { S.swing = +e.target.value; $('swV').textContent = S.swing + '%'; };
  $('huR').oninput = e => { S.human = +e.target.value; $('huV').textContent = S.human + '%'; };
  $('keySel').onchange = e => { S.key = e.target.value; render(); };
  $('modeSel').onchange = e => { S.mode = e.target.value; S.leadExtra = []; S.leadDel.clear(); buildSong(); render(); };
}
// --- chords ---
function vChords() {
  const set = chordSet();
  const per = 16, pages = Math.ceil(S.song.totalBars / per);
  S.chordPage = Math.min(S.chordPage || 0, pages - 1);
  const b0 = S.chordPage * per;
  $('screen').innerHTML = `<div class="card"><h3>Progressione</h3>
    <div class="row"><select id="libSel">${['auto', ...Object.keys(LIBS)].map(k => `<option value="${k}"${k === S.chordLib ? ' selected' : ''}>${k === 'auto' ? 'auto (' + S.song.prog + ')' : k}</option>`).join('')}</select>
    <span class="bars">bar ${b0 + 1}–${Math.min(b0 + per, S.song.totalBars)}</span></div>
    <p>Tocca una cella per passare all'accordo successivo della libreria.</p>
    <div class="grid8">` + S.song.barChords.slice(b0, b0 + per).map((ci, j) => {
      const bar = b0 + j;
      return `<div class="cell" data-bar="${bar}" style="background:${['#3ddc84', '#ffc93c', '#ff5a5a', '#4aa8ff'][ci % 4]}22;border-color:${['#3ddc84', '#ffc93c', '#ff5a5a', '#4aa8ff'][ci % 4]}">${chordShort(set[ci % set.length])}</div>`;
    }).join('') + `</div>
    <div class="row" style="margin-top:8px"><button class="chip" id="pgPrev">←</button><span>${S.chordPage + 1}/${pages}</span><button class="chip" id="pgNext">→</button></div></div>`;
  $('libSel').onchange = e => { S.chordLib = e.target.value; S.chordOv = {}; buildSong(); render(); };
  $('pgPrev').onclick = () => { S.chordPage = (S.chordPage + pages - 1) % pages; render(); };
  $('pgNext').onclick = () => { S.chordPage = (S.chordPage + 1) % pages; render(); };
  $('screen').querySelectorAll('.cell').forEach(el => el.onclick = () => {
    const bar = +el.dataset.bar, set2 = chordSet();
    S.chordOv[bar] = ((S.chordOv[bar] ?? S.song.barChords[bar]) + 1) % set2.length;
    buildSong(); render();
  });
}
// --- arrange ---
function vArrange() {
  const sg = S.song;
  $('screen').innerHTML = `<div class="card"><h3>Struttura</h3><p>Energia = chi suona, non nuove note (spec 17).</p>
    <div class="row"><select id="tplSel">${['auto', 'one-loop', 'pop', 'trap', 'edm'].map(t => `<option${t === (S.tpl || 'auto') ? ' selected' : ''} value="${t}">${t}</option>`).join('')}</select></div></div>
    <div class="card">` + sg.sections.map((s, i) => {
      const m = S.mutes[i] || {};
      const tg = (k, lb) => `<button class="mini${m[k] === 0 ? ' off' : ''}" data-s="${i}" data-k="${k}">${lb}</button>`;
      return `<div class="sect"><span class="nm">${s.name}</span><span class="bars">${s.bars}b</span>${tg('lead', 'L')}${tg('chords', 'C')}${tg('bass', 'B')}${tg('kick', 'K')}${tg('snare', 'S')}${tg('hat', 'H')}</div>`;
    }).join('') + `</div>`;
  $('tplSel').onchange = e => { S.tpl = e.target.value === 'auto' ? null : e.target.value; S.mutes = {}; buildSong(); render(); };
  $('screen').querySelectorAll('.mini').forEach(b => b.onclick = () => {
    const i = +b.dataset.s, k = b.dataset.k;
    S.mutes[i] = S.mutes[i] || {};
    S.mutes[i][k] = S.mutes[i][k] === 0 ? 1 : 0;
    buildSong(); render();
  });
}
// --- piano ---
function vPiano() {
  $('screen').innerHTML = `<div class="card"><h3>Piano roll — MIDI vero</h3><p>Tocca per aggiungere/togliere note lead (snap in key + griglia).</p>
    <div class="chips">${['lead', 'chords', 'bass', 'drums'].map(t => `<button class="chip${S.show[t] ? ' on' : ''}" data-tr="${t}">${t}</button>`).join('')}
    <button class="chip" id="regenLead">🎲 lead</button></div></div>
    <div id="rollWrap"><canvas id="roll"></canvas></div>`;
  $('screen').querySelectorAll('[data-tr]').forEach(b => b.onclick = () => { S.show[b.dataset.tr] ^= 1; render(); });
  $('regenLead').onclick = () => {
    S.leadExtra = []; S.leadDel.clear();
    S.song.tracks.lead = genMemorable(nameToMidi(S.key), S.mode, mulberry32(S.seed * 31 + 1), 4);
    render();
  };
  drawRoll();
}
function drawRoll() {
  const evs = allEvents().filter(e => S.show[e.track]);
  const pitched = evs.filter(e => !e.drum);
  if (!pitched.length) return;
  let lo = 99, hi = 0;
  for (const e of pitched) { lo = Math.min(lo, e.midi); hi = Math.max(hi, e.midi); }
  lo -= 1; hi += 1;
  const PX = 7, ROWH = 12, top = 8, drumH = 34;
  const H = top + (hi - lo + 1) * ROWH + drumH + 8;
  const totalSteps = S.song.totalBars * 16, W = totalSteps * PX;
  const c = $('roll'); c.width = W; c.height = H; c.style.width = W + 'px';
  const x = c.getContext('2d');
  x.fillStyle = '#101016'; x.fillRect(0, 0, W, H);
  x.strokeStyle = '#222'; x.lineWidth = 1;
  for (let b = 0; b <= S.song.totalBars; b++) { x.beginPath(); x.moveTo(b * 16 * PX, 0); x.lineTo(b * 16 * PX, H); x.stroke(); }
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
  c.onclick = ev => {
    const r = c.getBoundingClientRect();
    const step = Math.floor((ev.clientX - r.left) / PX);
    const midi = hi - Math.floor((ev.clientY - r.top - top) / ROWH);
    if (midi < lo || midi > hi) return;
    const snapped = snapToScale(midi - keyOffset(), nameToMidi(S.song.tonic), S.mode) + keyOffset();
    const tick = step * STEP;
    const off = keyOffset();
    // cerca tra le extra (già trasposte)
    const xi = S.leadExtra.findIndex(n => Math.abs(n.tick - tick) < STEP && Math.abs(n.midi - snapped) <= 1);
    if (xi >= 0) { S.leadExtra.splice(xi, 1); render(); return; }
    // cerca nella base (pre-trasposizione)
    const base = S.song.tracks.lead.find(n => !S.leadDel.has(n.tick + ':' + n.midi) && Math.abs(n.tick - tick) < STEP && Math.abs(n.midi + off - snapped) <= 1);
    if (base) S.leadDel.add(base.tick + ':' + base.midi);
    else S.leadExtra.push({ midi: snapped, tick, dur: 2 * STEP, vel: 85 });
    render();
  };
}
// --- export ---
function vExport() {
  $('screen').innerHTML = `<div class="card"><h3>Export audio &amp; MIDI</h3>
    <p>${S.song.totalBars} bar · ${effBpm()} BPM · swing ${S.swing}% · humanize ${S.human}%</p>
    <div class="row"><button class="cta big" id="midiBtn">⬇ MIDI file</button></div>
    <div class="row"><button class="cta big" id="wavBtn">⬇ Audio WAV</button></div>
    <div class="log" id="exportLog" style="margin-top:10px">Pronto.</div></div>`;
  $('midiBtn').onclick = exportMidi;
  $('wavBtn').onclick = exportWav;
}

// ---------- boot ----------
export function bootApp() {
  shell();
  buildSong();
  render();
}
bootApp();
