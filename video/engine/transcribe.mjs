// Word timing for the narration.
// Runs on the render runner: whisper.cpp transcribes the voiceover, then the script's
// own words are aligned to whisper's words (dynamic programming), so captions use the
// exact script text with real timings. Unmatched words are interpolated.
//
// usage: node engine/transcribe.mjs <audio.mp3> <storyboard.json> <out captions.json>

import {execSync} from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import {downloadWhisperModel, installWhisperCpp, toCaptions, transcribe} from "@remotion/install-whisper-cpp";

const [, , audioPath, storyboardPath, outPath] = process.argv;
const WHISPER_DIR = path.resolve(".whisper/cpp"); // must not exist before installWhisperCpp builds it
const MODEL_DIR = path.resolve(".whisper/models");
const MODEL = "small.en";

const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const under100 = (n) => (n < 20 ? [ONES[n]] : [TENS[Math.floor(n / 10)], ...(n % 10 ? [ONES[n % 10]] : [])]);
const numWords = (n) => {
  if (n >= 1100 && n < 2100 && n % 100 !== 0) return [...under100(Math.floor(n / 100)), ...under100(n % 100)]; // years
  const out = [];
  if (n >= 1000) {
    out.push(...under100(Math.floor(n / 1000)), "thousand");
    n %= 1000;
  }
  if (n >= 100) {
    out.push(ONES[Math.floor(n / 100)], "hundred");
    n %= 100;
    if (n) out.push("and");
  }
  if (n || !out.length) out.push(...under100(n));
  return out;
};

// split into comparable word units: lowercase, hyphens split, digits spelled out
const units = (raw) => {
  const clean = raw.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9\- ]/g, " ");
  return clean
    .split(/[\s-]+/)
    .filter(Boolean)
    .flatMap((w) => (/^\d+$/.test(w) ? numWords(parseInt(w.replace(/,/g, ""), 10)) : [w]));
};

const storyboard = JSON.parse(fs.readFileSync(storyboardPath, "utf8"));
const scriptWords = storyboard.narration.split(/\s+/).filter(Boolean);

// 1. transcribe
fs.mkdirSync(MODEL_DIR, {recursive: true});
await installWhisperCpp({to: WHISPER_DIR, version: "1.5.5", printOutput: false});
await downloadWhisperModel({model: MODEL, folder: MODEL_DIR, printOutput: false});
const wav = path.resolve(".whisper/models/input.wav");
execSync(`ffmpeg -y -loglevel error -i "${audioPath}" -ar 16000 -ac 1 -c:a pcm_s16le "${wav}"`);
const whisper = await transcribe({
  inputPath: wav,
  whisperPath: WHISPER_DIR,
  whisperCppVersion: "1.5.5",
  model: MODEL,
  modelFolder: MODEL_DIR,
  tokenLevelTimestamps: true,
  splitOnWord: true,
  printOutput: false,
});
const {captions} = toCaptions({whisperCppOutput: whisper});

// whisper units with times (a token like "1588" becomes several units sharing its span)
const W = [];
for (const c of captions) {
  const u = units(c.text);
  u.forEach((w, i) => {
    const span = (c.endMs - c.startMs) / u.length;
    W.push({w, start: (c.startMs + span * i) / 1000, end: (c.startMs + span * (i + 1)) / 1000});
  });
}

// script units, remembering which script word each belongs to
const S = [];
scriptWords.forEach((word, wi) => units(word).forEach((w) => S.push({w, wi})));

// 2. align (edit distance)
const n = S.length;
const m = W.length;
const dp = Array.from({length: n + 1}, () => new Float64Array(m + 1));
const bt = Array.from({length: n + 1}, () => new Uint8Array(m + 1));
for (let i = 1; i <= n; i++) {
  dp[i][0] = i;
  bt[i][0] = 1;
}
for (let j = 1; j <= m; j++) {
  dp[0][j] = j;
  bt[0][j] = 2;
}
for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= m; j++) {
    const sub = dp[i - 1][j - 1] + (S[i - 1].w === W[j - 1].w ? 0 : 1);
    const del = dp[i - 1][j] + 1;
    const ins = dp[i][j - 1] + 1;
    if (sub <= del && sub <= ins) {
      dp[i][j] = sub;
      bt[i][j] = 0;
    } else if (del <= ins) {
      dp[i][j] = del;
      bt[i][j] = 1;
    } else {
      dp[i][j] = ins;
      bt[i][j] = 2;
    }
  }
}
const match = new Array(n).fill(null);
for (let i = n, j = m; i > 0 || j > 0; ) {
  if (i > 0 && j > 0 && bt[i][j] === 0) {
    if (S[i - 1].w === W[j - 1].w) match[i - 1] = W[j - 1];
    i--;
    j--;
  } else if (i > 0 && (j === 0 || bt[i][j] === 1)) i--;
  else j--;
}

// 3. fill unmatched units by interpolating between matched neighbours
const times = match.map((x) => (x ? {start: x.start, end: x.end} : null));
for (let i = 0; i < n; i++) {
  if (times[i]) continue;
  let a = i - 1;
  while (a >= 0 && !times[a]) a--;
  let b = i + 1;
  while (b < n && !times[b]) b++;
  const t0 = a >= 0 ? times[a].end : 0;
  const t1 = b < n ? times[b].start : W.length ? W[W.length - 1].end : 0;
  const k = b - a;
  for (let q = a + 1; q < b; q++) {
    const f0 = (q - a - 1) / (k - 1);
    const f1 = (q - a) / (k - 1);
    times[q] = {start: t0 + (t1 - t0) * f0, end: t0 + (t1 - t0) * f1};
  }
  i = b - 1;
}

// 3b. snap to real pauses: whisper tends to stretch a word across the silence before it
const sil = [];
const det = execSync(`ffmpeg -hide_banner -i "${wav}" -af silencedetect=n=-35dB:d=0.18 -f null - 2>&1`).toString();
let s0 = null;
for (const line of det.split("\n")) {
  const a = line.match(/silence_start: ([\d.]+)/);
  const b = line.match(/silence_end: ([\d.]+)/);
  if (a) s0 = parseFloat(a[1]);
  if (b && s0 !== null) {
    sil.push([s0, parseFloat(b[1])]);
    s0 = null;
  }
}
const pad = 0.03;
for (const [a, b] of sil) {
  for (const t of times) {
    if (t.start >= a - pad && t.start < b) t.start = b; // word begins inside a pause -> starts when speech resumes
    if (t.end > a && t.end <= b + pad && t.start < a) t.end = a; // word runs into a pause -> ends when speech stops
  }
}
// repair collapsed words: share each run of too-short words with its neighbour by letter count
const MIN = 0.08;
for (let i = 0; i < n; i++) {
  if (times[i].end < times[i].start) times[i].end = times[i].start;
  if (i && times[i].start < times[i - 1].end) times[i].start = times[i - 1].end;
}
for (let i = 0; i < n; i++) {
  if (times[i].end - times[i].start >= MIN) continue;
  let j = i;
  while (j < n && times[j].end - times[j].start < MIN) j++;
  const lo = i, hi = Math.min(n - 1, j); // include the next healthy unit as donor
  const t0 = times[lo].start, t1 = times[hi].end;
  const w = S.slice(lo, hi + 1).map((u) => 1 + u.w.length);
  const tot = w.reduce((a, b) => a + b, 0);
  let acc = t0;
  for (let k = lo; k <= hi; k++) {
    const d = ((t1 - t0) * w[k - lo]) / tot;
    times[k] = {start: acc, end: acc + d};
    acc += d;
  }
  i = hi;
}
console.log(`pauses found: ${sil.length}`);

// 4. back to script words
const out = scriptWords.map((text, wi) => {
  const us = S.map((s, k) => ({...s, k})).filter((s) => s.wi === wi);
  return {text, start: +times[us[0].k].start.toFixed(3), end: +times[us[us.length - 1].k].end.toFixed(3)};
});
const matched = match.filter(Boolean).length;
fs.writeFileSync(outPath, JSON.stringify(out, null, 1));
console.log(`aligned ${matched}/${n} units (${Math.round((100 * matched) / n)}%), ${out.length} words, ends at ${out[out.length - 1].end}s`);
