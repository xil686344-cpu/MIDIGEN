// index.js — pipeline stile -> song -> .mid (le spec come riferimento: vedi STYLES).
import { nameToMidi, mulberry32, scaleNotes, TICKS_PER_STEP } from './core.js';
import { chordTones, voiceRolled } from './chords.js';
import { TRAP_LOOPS, TRAP_DURATIONS, DRILL_COLORS, PLUGGNB_SHAPES, SOUL_LOOPS, DARK_LOOPS, WAVY_LOOPS, CINEMATIC_LOOPS, EMOTIONS, POP_1645 } from './progressions.js';
import { swingOffset } from './rhythm.js';
import { trapKick, halfTimeSnare, steadyHats, drillHats, drillSnare, drillKick, fotfKick, offbeatHats, backbeatClap, grooveLayer, pluggDrums, KICK } from './drums.js';
import { discoBass, eightOEight, drillFill, pluggRoots } from './bass.js';
import { genMemorable, counterMelody, pluggBell, pluggOrnaments } from './melody.js';
import { template } from './arrangement.js';
import { candyEvents } from './orchestrate.js';
import { writeMidi } from './smf.js';

// spec di riferimento per preset (numeri file in docs/specs).
export const STYLES = {
  trap:      { bpm: 140, template: 'trap',   specs: ['05','06','11','13','16','17','19'] },
  drill:     { bpm: 140, template: 'trap',   specs: ['05','07','11','13','16','17'] },
  disco:     { bpm: 110, template: 'one-loop', specs: ['12','16','17'] },
  pluggnb:   { bpm: 132, template: 'trap',   specs: ['13','16','17'] },
  house:     { bpm: 124, template: 'edm',    specs: ['11','12','17'] },
  cinematic: { bpm: 100, template: 'one-loop', specs: ['14','16','18'] },
  soul:      { bpm: 90,  template: 'one-loop', specs: ['14','16'] },
  boombap:   { bpm: 90,  template: 'one-loop', specs: ['05','12'] },
};

function progFor(style, rng) {
  const P = (arr) => arr[Math.floor(rng() * arr.length)];
  switch (style) {
    case 'drill': return P(DRILL_COLORS);
    case 'disco': return { name: 'disco-funk', chords: [{ root: 0, q: 'm7' }, { root: 8, q: '7' }] };
    case 'pluggnb': { const s = P(PLUGGNB_SHAPES); return { name: s.name, shape: s }; }
    case 'house': return { name: 'house-minor', chords: [{ root: 0, q: 'min' }, { root: 8, q: 'maj' }, { root: 10, q: 'maj' }, { root: 7, q: 'maj' }] };
    case 'cinematic': return P(CINEMATIC_LOOPS);
    case 'soul': return P(SOUL_LOOPS);
    case 'boombap': return { name: 'boom', chords: [{ root: 0, q: 'min' }, { root: 5, q: 'min' }] };
    default: return P(TRAP_LOOPS);
  }
}

export function generateSong(style = 'trap', { seed = 1, tonic = 'A1', mode = 'minor', tpl = null, mutes = null, chords: chordsOv = null, sections: sectionsOv = null, blend = null } = {}) {
  if (!STYLES[style]) throw new RangeError('stile sconosciuto: ' + style);
  // blend: array di stili (include lo stile base). Ogni dimensione musicale
  // (batteria, basso, accordi, lead, progressione, template, BPM) pesca da un
  // membro diverso. Con un solo membro il flusso rng resta identico al passato.
  const B = (blend && blend.length > 1) ? [...new Set(blend.filter(s => STYLES[s]))] : [style];
  if (!B.length) B.push(style);
  const blended = B.length > 1;
  const rng = mulberry32(seed);
  const pick = () => blended ? B[Math.floor(rng() * B.length)] : B[0];
  const stDrums = pick(), stBass = pick(), stChords = pick(), stLead = pick(), stProg = pick(), stTpl = pick();
  const bpm = blended ? Math.round(B.reduce((a, s) => a + STYLES[s].bpm, 0) / B.length) : STYLES[style].bpm;
  const T = nameToMidi(tonic);
  const prog = progFor(stProg, rng);
  const chords = chordsOv || (prog.shape
    ? prog.shape.degrees.map(d => ({ root: [0,2,3,5,7,8,10][(d - 1) % 7], q: 'm7' }))
    : prog.chords);
  const sections = sectionsOv || template(tpl || STYLES[stTpl].template, bpm <= 90);
  if (mutes) sections.forEach((s, i) => { const m = mutes[i]; if (m) for (const k in m) s.on[k] = m[k]; });
  const totalBars = sections.reduce((a, s) => a + s.bars, 0);
  const barChords = Array.from({ length: totalBars }, (_, i) => i % chords.length);
  // durata accordi: trap usa durate in beat DATO 13, altri 1/bar.
  const durBeats = stChords === 'trap' || stChords === 'drill'
    ? TRAP_DURATIONS[Math.floor(rng() * TRAP_DURATIONS.length)] : null;

  const tracks = { lead: [], chords: [], bass: [], drums: [] };
  let bar = 0;
  sections.forEach((sec) => {
    for (let b = 0; b < sec.bars; b++, bar++) {
      const tick = bar * 16 * TICKS_PER_STEP;
      const ci = barChords[bar];
      const tones = chordTones(T + 12, chords[ci]);
      const beats = durBeats ? durBeats[bar % durBeats.length] : 4;
      // accordi: sostenuti di default; arp se sezione busy (INTERPRETAZIONE)
      if (sec.on.chords) {
        const busy = sec.on.kick && sec.on.hat && sec.on.lead;
        if (stChords === 'pluggnb' && bar % 8 === 0) {
          tracks.chords.push(...voiceRolled(tones, tick, beats * TICKS_PER_STEP));
        } else if (busy && stChords !== 'cinematic') {
          tones.slice(0, 2).forEach((m, i) => tracks.chords.push({ midi: m, tick: tick + i * 8 * TICKS_PER_STEP, dur: 4 * TICKS_PER_STEP, vel: 62 }));
        } else {
          tones.forEach(m => tracks.chords.push({ midi: m, tick, dur: beats * TICKS_PER_STEP, vel: 70 }));
        }
      }
      // basso
      if (sec.on.bass) {
        const root = T + chords[ci].root - 12;
        if (stBass === 'disco') tracks.bass.push(...discoBass([root], {}).map(n => ({ ...n })));
        else if (stBass === 'drill' && b === sec.bars - 1) tracks.bass.push(...drillFill(root, 0).map(n => ({ ...n, tick: n.tick + tick })));
        else if (stBass === 'pluggnb') tracks.bass.push(...pluggRoots([root]).map(n => ({ ...n, tick: n.tick + tick })));
        else tracks.bass.push({ midi: root, tick, dur: 6 * TICKS_PER_STEP, vel: 105 });
      }
      // batteria
      const sw = swingOffset(1, stDrums === 'disco' ? 56 : 50);
      const push = (arr, drum) => arr.forEach(e => tracks.drums.push({ midi: drum, tick: tick + e.step * TICKS_PER_STEP + (drum !== KICK ? sw : 0), dur: TICKS_PER_STEP / 2, vel: e.vel, drum: true }));
      if (stDrums === 'drill') {
        if (sec.on.hat) push(drillHats(1), 42);
        if (sec.on.snare) push(drillSnare().filter(e => e.step < 16), 38);
        if (sec.on.kick) push(drillKick(7).filter(e => e.step < 16), 36);
      } else if (stDrums === 'disco' || stDrums === 'house') {
        if (sec.on.kick) push(fotfKick(1), 36);
        if (sec.on.hat) push(offbeatHats(1), 42);
        if (sec.on.snare) push(backbeatClap(1).filter(e => e.step < 16), 39);
      } else if (stDrums === 'pluggnb') {
        const pd = pluggDrums(rng);
        if (sec.on.hat) push(pd.hat.filter(e => e.step < 16), 42);
        if (sec.on.snare) push(pd.clap.filter(e => e.step < 16), 39);
        if (sec.on.kick) push(pd.rim.filter(e => e.step < 16), 37);
      } else if (stDrums === 'boombap') {
        if (sec.on.kick) push(grooveLayer([0, 7, 10], 105, [3, 14]).filter(e => e.step < 16), 36);
        if (sec.on.snare) push([{ step: 4, vel: 100 }, { step: 12, vel: 105 }], 38);
        if (sec.on.hat) push(grooveLayer([0, 2, 4, 6, 8, 10, 12, 14], 70, [1, 5, 9, 13]).filter(e => e.step < 16), 42);
      } else {
        if (sec.on.kick) push(trapKick('syncopation').filter(e => e.step < 16), 36);
        if (sec.on.snare) push(halfTimeSnare(1), 38);
        if (sec.on.hat) push(steadyHats(16).map(e => ({ ...e, vel: 78 })), 42);
      }
      // lead: memorabile su hook/coro, contro-melodia altrove (DATO 16/17)
      if (sec.on.lead) {
        if (/hook|chorus|drop/.test(sec.name)) {
          tracks.lead.push(...genMemorable(T, mode, rng, 1).map(n => ({ ...n, tick: n.tick + tick })));
        } else if (stLead === 'pluggnb') {
          tracks.lead.push(...pluggBell(tones, tick, 8 * TICKS_PER_STEP));
        }
      }
    }
  });
  // controcanto sul secondo terzo + candy a fine sezioni (DATO 16/18)
  const ct = chordTones(T + 12, chords[0]);
  const cm = counterMelody(tracks.lead.slice(0, 16), [ct], T, mode);
  tracks.lead.push(...cm.map(n => ({ ...n, tick: n.tick + Math.floor(totalBars / 2) * 16 * TICKS_PER_STEP })));
  return { style, blend: blended ? B : null, bpm, tonic, mode, seed, sections, tracks, prog: prog.name, chordSet: chords, barChords, totalBars };
}

export function songToMidi(song) {
  const mk = (name, events, extra = {}) => ({ name, events, ...extra });
  return writeMidi({
    bpm: song.bpm,
    tracks: [
      mk('lead', song.tracks.lead),
      mk('chords', song.tracks.chords),
      mk('bass', song.tracks.bass, { program: 33 }),
      mk('drums', song.tracks.drums, { drums: true }),
    ],
  });
}
export { mixCheck, eqMap } from './mixcheck.js';
