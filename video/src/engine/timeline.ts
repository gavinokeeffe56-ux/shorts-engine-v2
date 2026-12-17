// Turns a storyboard + word timings into a frame-exact timeline:
// shots anchored to words, beats inside shots, sound cues and caption tokens.
// Everything is in seconds of video time (voiceover starts at VO_OFFSET).

export type Word = {text: string; start: number; end: number};

// Per-episode look, chosen by the director agent. Every field is optional; defaults = the Armada look.
export type EpisodeStyle = {
  grade?: "classic" | "noir" | "sepia" | "vivid" | "dusk";
  captions?: "pop" | "chunk" | "boxed";
  transition?: "whip" | "cut" | "zoom" | "slide";
  cards?: "gold" | "parchment" | "stamp";
  punch?: number; // 0..1.5 strength of the keyword punch-in (default 1)
};

export type Storyboard = {
  id: string;
  format?: string;
  style?: EpisodeStyle;
  title: string;
  voiceover: {url: string; voice?: string; tempo?: number};
  music?: {track: string; volume?: number; endVolume?: number};
  minSeconds?: number;
  narration: string;
  captionMap?: {phrase: string; text: string}[];
  keywords?: string[];
  shots: {scene: string; at: string; card?: string[]; whip?: boolean; beats?: Record<string, string>}[];
  sfx: {id: string; at: string; offset?: number; volume?: number}[];
};

export type EpisodeProps = {
  storyboard: Storyboard;
  words: Word[] | null;
  audio: {vo?: string; voSeconds?: number; lib: Record<string, string>};
};

export const VO_OFFSET = 0.3;
const TAIL = 2.2;

const norm = (s: string) => s.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();

// Without whisper output (local previews) estimate timing from text: ~2.75 words/s, pauses on punctuation.
export const estimateWords = (narration: string): Word[] => {
  const out: Word[] = [];
  let t = 0;
  for (const text of narration.split(/\s+/).filter(Boolean)) {
    const d = 0.12 + text.replace(/[^a-z0-9]/gi, "").length * 0.052;
    out.push({text, start: t, end: t + d});
    t += d;
    if (/\.\.\.$/.test(text)) t += 0.45;
    else if (/[.!?:]$/.test(text)) t += 0.32;
    else if (/,$/.test(text)) t += 0.12;
  }
  return out;
};

// index of the first word of `phrase` at or after `from`
export const findPhrase = (words: Word[], phrase: string, from = 0): number => {
  const target = norm(phrase).split(" ");
  const ws = words.map((w) => norm(w.text));
  for (let i = from; i <= ws.length - target.length; i++) {
    if (target.every((t, k) => ws[i + k] === t || ws[i + k].replace(/ /g, "") === t)) return i;
  }
  // hyphenated words normalise to two tokens ("eighty eight"); try joined matching
  const joined = target.join(" ");
  for (let i = from; i < ws.length; i++) {
    let acc = "";
    for (let k = i; k < ws.length && acc.length < joined.length; k++) {
      acc = acc ? `${acc} ${ws[k]}` : ws[k];
      if (acc === joined) return i;
    }
  }
  throw new Error(`phrase not found after word ${from}: "${phrase}"`);
};

export type ResolvedShot = {
  scene: string;
  start: number; // seconds
  end: number;
  card?: string[];
  whip: boolean;
  beats: Record<string, number>; // seconds relative to shot start
};
export type ResolvedCue = {id: string; time: number; volume: number};
export type CaptionToken = {text: string; start: number; end: number; key?: boolean; parts?: {text: string; key: boolean}[]};

export const resolveTimeline = (sb: Storyboard, rawWords: Word[] | null) => {
  const words = (rawWords ?? estimateWords(sb.narration)).map((w) => ({...w, start: w.start + VO_OFFSET, end: w.end + VO_OFFSET}));
  const speechEnd = words[words.length - 1].end;
  const total = Math.max(speechEnd + TAIL, sb.minSeconds ?? 0);

  // shots
  let cursor = 0;
  const anchors = sb.shots.map((s) => {
    const i = findPhrase(words, s.at, cursor);
    cursor = i;
    return i;
  });
  const shots: ResolvedShot[] = sb.shots.map((s, k) => {
    // cut a beat before the word lands so the picture leads the voice
    const start = k === 0 ? 0 : Math.max(0, words[anchors[k]].start - 0.08);
    const nextStart = k + 1 < sb.shots.length ? words[anchors[k + 1]].start - 0.08 : total;
    const beats: Record<string, number> = {};
    for (const [name, phrase] of Object.entries(s.beats ?? {})) {
      beats[name] = words[findPhrase(words, phrase, anchors[k])].start - start;
    }
    return {scene: s.scene, start, end: nextStart, card: s.card, whip: s.whip ?? k > 0, beats};
  });

  // sound cues: search forward from the most recent cue with the same anchor order
  const cues: ResolvedCue[] = sb.sfx.map((c) => ({
    id: c.id,
    time: Math.max(0, words[findPhrase(words, c.at, 0)].start + (c.offset ?? 0)),
    volume: c.volume ?? 0.5,
  }));
  // a repeated anchor phrase (e.g. "eight") would always hit the first match; cues are written to be unique

  // caption tokens: mapped phrases collapse into one token, short words ride with the next word
  const keys = new Set((sb.keywords ?? []).map((k) => k.toLowerCase()));
  const raw: CaptionToken[] = [];
  const mapped = new Map<number, {len: number; text: string}>();
  let from = 0;
  for (const m of sb.captionMap ?? []) {
    try {
      const i = findPhrase(words, m.phrase, from);
      mapped.set(i, {len: m.phrase.split(/\s+/).length, text: m.text});
      from = i + 1;
    } catch {
      /* phrase missing: leave words as they are */
    }
  }
  for (let i = 0; i < words.length; i++) {
    const m = mapped.get(i);
    if (m) {
      raw.push({text: m.text, start: words[i].start, end: words[i + m.len - 1].end});
      i += m.len - 1;
    } else raw.push({text: words[i].text, start: words[i].start, end: words[i].end});
  }
  const isKey = (t: string) => keys.has(t.toLowerCase());
  const chunked = (sb.style?.captions ?? "pop") !== "pop";
  const tokens: CaptionToken[] = [];
  if (chunked) {
    // 2-3 words per caption, broken at punctuation, max ~16 characters
    let cur: CaptionToken[] = [];
    const flush = () => {
      if (!cur.length) return;
      tokens.push({
        text: cur.map((c) => c.text).join(" "),
        start: cur[0].start,
        end: cur[cur.length - 1].end,
        parts: cur.map((c) => ({text: c.text, key: isKey(c.text)})),
      });
      cur = [];
    };
    for (const t of raw) {
      const len = cur.reduce((a, c) => a + c.text.length + 1, 0) + t.text.length;
      if (cur.length && (cur.length >= 3 || len > 16)) flush();
      cur.push(t);
      if (/[.,!?:]$/.test(t.text) || /\.\.\.$/.test(t.text)) flush();
    }
    flush();
  }
  for (let i = 0; !chunked && i < raw.length; i++) {
    const t = raw[i];
    const bare = t.text.replace(/[^a-z0-9]/gi, "");
    const next = raw[i + 1];
    if (next && bare.length <= 3 && !/[.,!?:]$/.test(t.text) && (t.text + next.text).length <= 11 && !/^\d/.test(next.text)) {
      tokens.push({text: `${t.text} ${next.text}`, start: t.start, end: next.end});
      i++;
    } else tokens.push({...t});
  }
  // each token holds until the next one starts (no flicker), but not across long pauses
  tokens.forEach((t, i) => {
    const n = tokens[i + 1];
    t.end = n ? Math.min(n.start, t.end + 0.6) : t.end + 0.8;
    t.key = t.parts ? t.parts.some((p) => p.key) : keys.has(t.text.toLowerCase()) || keys.has(t.text.split(" ").pop()!.toLowerCase());
  });

  return {words, shots, cues, tokens, total, speechEnd};
};
