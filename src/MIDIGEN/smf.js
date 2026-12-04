// smf.js — writer Standard MIDI File formato 1 (multitraccia). Zero dipendenze.
// Track: {name, program?, events:[{tick, midi, dur, vel, drum?} | {tick, bend}]}.
// bend: pitch-bend -8192..8191 per slide 808 (spec 07: slide→MIDI via bend).
import { TPQ } from './core.js';

function vlq(n) {
  let b = [n & 0x7F];
  while ((n >>= 7)) b.unshift(0x80 | (n & 0x7F));
  return b;
}
function u16(n) { return [(n >> 8) & 0xFF, n & 0xFF]; }
function u32(n) { return [(n >> 24) & 0xFF, (n >> 16) & 0xFF, (n >> 8) & 0xFF, n & 0xFF]; }
function text(type, str) {
  const b = [...new TextEncoder().encode(str)];
  return [0x00, 0xFF, type, ...vlq(b.length), ...b];
}
export function writeMidi({ bpm = 140, tracks = [], timeSig = [4, 4] }) {
  const out = [...new TextEncoder().encode('MThd'), ...u32(6), ...u16(1), ...u16(tracks.length + 1), ...u16(TPQ)];
  // tempo track
  const mpq = Math.round(60000000 / bpm);
  let tempo = [0x00, 0xFF, 0x51, 0x03, (mpq >> 16) & 0xFF, (mpq >> 8) & 0xFF, mpq & 0xFF,
    0x00, 0xFF, 0x58, 0x04, timeSig[0], 2, 24, 8, ...text(0x03, 'MIDIGEN')];
  tempo.push(0x00, 0xFF, 0x2F, 0x00);
  out.push(...new TextEncoder().encode('MTrk'), ...u32(tempo.length), ...tempo);
  for (const t of tracks) {
    const ev = [];
    ev.push(...text(0x03, t.name || 'track'));
    if (t.program != null) ev.push(0x00, 0xC0 | 0, t.program);
    if (t.channel === 9 || t.drums) { /* ch 10 tenuta per batteria via status */ }
    const ch = t.drums ? 9 : (t.channel ?? 0);
    const raw = [];
    for (const e of t.events) {
      if (e.bend != null) { raw.push({ tick: e.tick, bytes: [0xE0 | ch, 0x00, 0x40 + Math.round(e.bend / 128)] }); continue; }
      const status = (e.drum || t.drums) ? 0x90 | 9 : 0x90 | ch;
      const off = (e.drum || t.drums) ? 0x80 | 9 : 0x80 | ch;
      raw.push({ tick: e.tick, bytes: [status, e.midi & 0x7F, e.vel & 0x7F] });
      raw.push({ tick: e.tick + e.dur, bytes: [off, e.midi & 0x7F, 0x40] });
    }
    raw.sort((a, b) => a.tick - b.tick);
    let last = 0;
    const bytes = [...ev];
    for (const r of raw) { bytes.push(...vlq(r.tick - last), ...r.bytes); last = r.tick; }
    bytes.push(0x00, 0xFF, 0x2F, 0x00);
    out.push(...new TextEncoder().encode('MTrk'), ...u32(bytes.length), ...bytes);
  }
  return new Uint8Array(out);
}
// mini-parser per i test: conta note per track, legge bpm.
export function parseMidi(buf) {
  const td = new TextDecoder();
  if (td.decode(buf.slice(0, 4)) !== 'MThd') throw new Error('non è SMF');
  const ntracks = (buf[10] << 8) | buf[11];
  let pos = 14, tracks = [], bpm = null;
  for (let t = 0; t < ntracks && pos + 8 <= buf.length; t++) {
    let len = (buf[pos+4] << 24) | (buf[pos+5] << 16) | (buf[pos+6] << 8) | buf[pos+7];
    if (len < 0 || len > buf.length) throw new Error('SMF: lunghezza track invalida');
    const end = Math.min(pos + 8 + len, buf.length);
    let p = pos + 8, tick = 0, notes = 0, name = '';
    while (p < end && p < buf.length) {
      let d = 0, b;
      do { b = buf[p++] ?? 0; d = (d << 7) | (b & 0x7F); } while (b & 0x80);
      tick += d;
      if (p >= buf.length) break;
      const st = buf[p];
      if (st === 0xFF) { const type = buf[p+1]; let l = 0, q = p + 2, c; do { c = buf[q++] ?? 0; l = (l << 7) | (c & 0x7F); } while (c & 0x80);
        if (q + l > buf.length + 1) break;
        if (type === 0x51) bpm = Math.round(60000000 / ((buf[q] << 16) | (buf[q+1] << 8) | buf[q+2]));
        if (type === 0x03) name = td.decode(buf.slice(q, q + l));
        p = q + l;
      } else if (st < 0x80) { p++; } // running status inatteso: salta un byte
      else { const hi = st & 0xF0; const nlen = (hi === 0xC0 || hi === 0xD0) ? 2 : 3; if (hi === 0x90 && buf[p+2] !== 0) notes++; p += nlen; }
    }
    tracks.push({ name, notes });
    pos = end;
  }
  return { ntracks, bpm, tracks };
}
