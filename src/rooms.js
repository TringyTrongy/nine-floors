import { NAMES } from './names.js';
/** Nine Indian scripts have 128 places each in Unicode, one block after another, with the same letter at the same place. */
export const GROUND = 0x900, ROOMS = 128, FIRST = 0x05, LAST = 0x4d, END = -1;
export const FLOORS = [['Devanagari', 'Hindi, Marathi, Nepali'], ['Bengali', 'Bengali, Assamese'], ['Gurmukhi', 'Punjabi'], ['Gujarati', 'Gujarati'], ['Odia', 'Odia'], ['Tamil', 'Tamil'], ['Telugu', 'Telugu'], ['Kannada', 'Kannada'], ['Malayalam', 'Malayalam']].map(([name, used], floor) => ({ name, used, floor }));
export const code = (floor, room) => GROUND + floor * ROOMS + room, letter = (floor, room) => String.fromCodePoint(code(floor, room));
/** Does somebody live there? The browser's own Unicode tables know. */
export const lived = (floor, room) => /\p{Assigned}/u.test(letter(floor, room));
const HALT = 0x4d, DOT = 0x02, consonant = (r) => r >= 0x15 && r <= 0x39;
/** If a room is empty, who to ask instead, in order. All by sound, all on the same corridor. */
const NEXT = { 0x16: [0x15], 0x17: [0x15], 0x18: [0x17], 0x1b: [0x1a], 0x1d: [0x1c], 0x20: [0x1f], 0x21: [0x1f], 0x22: [0x21], 0x25: [0x24], 0x26: [0x24], 0x27: [0x26], 0x2b: [0x2a], 0x2c: [0x2a], 0x2d: [0x2c], 0x35: [0x2c], 0x37: [0x36], 0x33: [0x32], 0x34: [0x33], 0x31: [0x30], 0x29: [0x28], 0x0e: [0x0f], 0x12: [0x13], 0x46: [0x47], 0x4a: [0x4b], 0x0d: [0x0f], 0x11: [0x13], 0x45: [0x47], 0x49: [0x4b], 0x0b: [0x30, 0x41], 0x43: [HALT, 0x30, 0x41], 0x0c: [0x32, 0x41], 0x44: [0x43], 0x3c: [], 0x3d: [], 0x3a: [], 0x3b: [] };
function ask(floor, room) { if (lived(floor, room)) return [room]; const to = NEXT[room]; return to ? to.flatMap((r) => ask(floor, r)) : null; }
/** The nasal that belongs with the next consonant. Tamil writes it out instead of using a dot. */
const nasal = (r) => (r >= 0x15 && r <= 0x19 ? 0x19 : r >= 0x1a && r <= 0x1e ? 0x1e : r >= 0x1f && r <= 0x23 ? 0x23 : r >= 0x24 && r <= 0x28 ? 0x28 : 0x2e);
const SHORT = { 0x0f: 0x0e, 0x13: 0x12, 0x47: 0x46, 0x4b: 0x4a };
/** Spelling habits that a shift by 128 cannot know. Gives the rooms to use instead, or null. */
function habit(rooms, i, floor) {
  const r = rooms[i], before = rooms[i - 1], after = rooms[i + 1], then = rooms[i + 2], inside = typeof before === 'number' && before !== END;
  if (floor === 1 && r === 0x2f && inside && before !== HALT) return [0x2f, 0x3c]; // Bengali has a second ya, with a dot, inside words
  if (floor === 4 && r === 0x2f && inside) return [0x5f]; // and so does Odia
  if (floor === 4 && r === 0x35) return [before === HALT ? 0x71 : 0x2c]; // Odia says b for v, and has a w for after a consonant
  if (floor > 4 && SHORT[r] && ((after === DOT && consonant(then)) || (consonant(after) && then === HALT && rooms[i + 3] === after))) return [SHORT[r]]; // the south keeps a short e and o, as in Reddy
  if (floor === 2) { // Punjabi has its own nasal and doubling marks, and rarely joins letters
    if (r === DOT && (consonant(before) || [0x05, 0x07, 0x09, 0x0a, 0x3f, 0x41, 0x42].includes(before))) return [0x70];
    if (r === 0x0b) return [0x30, 0x3f]; if (r === 0x43) return [HALT, 0x30, 0x3f]; // ri, not ru
    if (consonant(r) && after === HALT && then === r && [0x3e, 0x40, 0x47, 0x48, 0x4b, 0x4c].includes(before)) return [];
    if (consonant(r) && after === HALT && then === r) return [[0x19, 0x1e, 0x23, 0x28, 0x2e].includes(r) ? 0x70 : 0x71];
    if (r === HALT && consonant(after) && ![0x30, 0x39].includes(after)) return [];
    if (r === HALT && before === after) return [];
  }
  if (floor === 5) { // Tamil writes its nasals out, and has two letters for n
    if (r === DOT) return [nasal(after), HALT];
    if (r === 0x28 && inside && !(after === HALT && then >= 0x24 && then <= 0x27)) return [0x29];
  }
  if (floor === 8 && r === DOT && after >= 0x1a && after <= 0x28) return [nasal(after), HALT]; // so does Malayalam, for some
  return null;
}
const CHILLU = { 0x23: 0x7a, 0x28: 0x7b, 0x30: 0x7c, 0x32: 0x7d, 0x33: 0x7e };
/** Write rooms on a floor. Each piece says which room was asked for and what was found: '' same room, 'next' next door, 'own' that script's own habit, 'none' nobody. */
export function write(rooms, floor) {
  const out = []; for (let i = 0; i < rooms.length; i++) { const r = rooms[i]; if (typeof r === 'string') { out.push({ text: r, room: null, how: '' }); continue; }
    if (r === END) { if (floor < 5) continue; const last = out.at(-1), end = floor === 8 && CHILLU[rooms[i - 1]]; if (end) out[out.length - 1] = { text: letter(8, end), room: rooms[i - 1], got: [end], how: 'own' }; else if (last) out.push({ text: letter(floor, HALT), room: HALT, got: [HALT], how: '' }); continue; }
    const own = habit(rooms, i, floor); if (own) { out.push({ text: own.map((q) => letter(floor, q)).join(''), room: r, got: own, how: 'own' }); continue; }
    const got = ask(floor, r); out.push(got ? { text: got.map((q) => letter(floor, q)).join(''), room: r, got, how: got.length === 1 && got[0] === r ? '' : got.length ? 'next' : 'none' } : { text: '', room: r, got: [], how: 'none' }); }
  return out;
}
export const spell = (rooms, floor) => write(rooms, floor).map((p) => p.text).join('');
/** Which floor a character lives on, or -1. */
export const floorOf = (c) => { const n = c.codePointAt(0) - GROUND; return n >= 0 && n < 9 * ROOMS ? Math.floor(n / ROOMS) : -1; };
const FROM = { '8:122': [0x23, HALT], '8:123': [0x28, HALT], '8:124': [0x30, HALT], '8:125': [0x32, HALT], '8:126': [0x33, HALT], '8:127': [0x15, HALT], '1:78': [0x24, HALT], '2:112': [DOT] };
/** Read a word already written in one of the nine scripts. */
function native(word) {
  const s = [...word.normalize('NFC')], floor = floorOf(s.find((c) => floorOf(c) >= 0)), out = []; s.forEach((c, i) => { const f = floorOf(c); if (f < 0) { if (!/[\u200c\u200d]/.test(c)) out.push(c); return; } const r = c.codePointAt(0) - GROUND - f * ROOMS; if (f === 2 && r === 113) { const n = s[i + 1] && s[i + 1].codePointAt(0) - code(2, 0); if (consonant(n)) out.push(n, HALT); return; } out.push(...(FROM[`${f}:${r}`] ?? [r])); });
  if (out.at(-1) === HALT) out[out.length - 1] = END; else if (floor < 4 && consonant(out.at(-1)) && out.length > 1) out.push(END); return out;
}
const VOWEL = { aa: [0x06, 0x3e], a: [0x05, null], ii: [0x08, 0x40], ee: [0x08, 0x40], i: [0x07, 0x3f], uu: [0x0a, 0x42], oo: [0x0a, 0x42], u: [0x09, 0x41], e: [0x0f, 0x47], ai: [0x10, 0x48], o: [0x13, 0x4b], au: [0x14, 0x4c], ou: [0x14, 0x4c] };
const CONS = { ksh: [0x15, HALT, 0x37], chh: [0x1b], kh: [0x16], gh: [0x18], ch: [0x1a], jh: [0x1d], Th: [0x20], Dh: [0x22], th: [0x25], dh: [0x27], ph: [0x2b], bh: [0x2d], sh: [0x36], zh: [0x34], ck: [0x15], k: [0x15], c: [0x15], q: [0x15], g: [0x17], j: [0x1c], z: [0x1c], T: [0x1f], D: [0x21], N: [0x23], t: [0x24], d: [0x26], n: [0x28], f: [0x2b], p: [0x2a], b: [0x2c], m: [0x2e], y: [0x2f], r: [0x30], L: [0x33], l: [0x32], v: [0x35], w: [0x35], S: [0x37], s: [0x38], h: [0x39], x: [0x15, HALT, 0x38] };
/** Guess the letters from an English spelling. English does not say which t, or how long an a is, so this can only guess. */
function english(word) {
  const known = NAMES.get(word.toLowerCase()); if (known) return native(known); let w = /^[A-Z][^A-Z]*$/.test(word) || word === word.toUpperCase() ? word.toLowerCase() : word; const out = []; let open = false, i = 0;
  while (i < w.length) {
    const v = [2, 1].map((n) => w.slice(i, i + n)).find((s) => VOWEL[s]); if (v) { const end = i + v.length === w.length, [alone, sign] = VOWEL[v === 'a' && end && open ? 'aa' : v]; if (!open) out.push(alone); else if (sign) out.push(sign); open = false; i += v.length; continue; }
    const c = [3, 2, 1].map((n) => w.slice(i, i + n)).find((s) => CONS[s]); if (!c) { out.push(w[i]); open = false; i++; continue; }
    const after = w.slice(i + c.length); if (c === 'y' && open && !after) { out.push(0x40); open = false; i++; continue; }
    if (((c === 'n' && /^[kgcjtdTD]/.test(after)) || (c === 'm' && /^[pb]/.test(after))) && !open && out.length) { out.push(DOT); i++; continue; }
    if (open) out.push(HALT); out.push(...(c === 'c' && /^[eiy]/.test(after) ? CONS.s : CONS[c])); open = true; i += c.length;
  }
  if (open) out.push(END); return out;
}
/** Any text to rooms. Words in one of the nine scripts are read as they are, the rest is guessed from English letters. */
export function read(text) { const out = []; for (const part of text.split(/(\s+)/)) { if (!part) continue; if (/^\s+$/.test(part)) out.push(' '); else if ([...part].some((c) => floorOf(c) >= 0)) out.push(...native(part)); else if (/^[\p{ASCII}]+$/u.test(part)) out.push(...english(part)); else out.push(...part); } return out; }
/** Leave the open ending out: what the page lists. */
export const listed = (rooms) => rooms.filter((r) => typeof r === 'number' && r !== END);
