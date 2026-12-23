// Prepares one episode for rendering (runs on the GitHub runner, which has open internet):
//  1. downloads the voiceover, speeds it up and loudness-normalises it -> public/vo.mp3
//  2. word timing with whisper.cpp, aligned to the script -> words in props
//  3. downloads the music track and every sound effect the storyboard uses -> public/lib/
//  4. writes out/props.json for `remotion render --props`
//
// usage: node engine/prepare.mjs <episode id>   (reads ../content/<id>/storyboard.json)

import {execFileSync, spawnSync} from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const id = process.argv[2];
if (!id) throw new Error("usage: node engine/prepare.mjs <episode id>");
const sbPath = path.resolve(`../content/${id}/storyboard.json`);
const sb = JSON.parse(fs.readFileSync(sbPath, "utf8"));
const lib = JSON.parse(fs.readFileSync(path.resolve("../assets/library.json"), "utf8"));

fs.mkdirSync("public/lib", {recursive: true});
fs.mkdirSync("out", {recursive: true});

const download = async (url, dest) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`download failed ${res.status} ${url}`);
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
};
const ffmpeg = (...args) => execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...args], {stdio: "inherit"});
const probe = (file) =>
  parseFloat(
    execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]).toString().trim(),
  );

// 1. voiceover
await download(sb.voiceover.url, "public/vo_raw.mp3");
// Optional voiceover.maxPause (seconds, after tempo): every pause longer than this is cut down to it
// (from its middle), for takes where the narrator leaves long gaps between sentences.
ffmpeg("-i", "public/vo_raw.mp3", "-filter:a", `atempo=${sb.voiceover.tempo ?? 1}`, "-ar", "48000", "public/vo_t.wav");
let voIn = "public/vo_t.wav";
if (sb.voiceover.maxPause) {
  const max = sb.voiceover.maxPause;
  const before = probe("public/vo_t.wav");
  const log = spawnSync("ffmpeg", ["-hide_banner", "-i", "public/vo_t.wav", "-af", `silencedetect=noise=-40dB:d=${max}`, "-f", "null", "-"], {encoding: "utf8"}).stderr;
  const starts = [...log.matchAll(/silence_start: ([\d.]+)/g)].map((m) => parseFloat(m[1]));
  const ends = [...log.matchAll(/silence_end: ([\d.]+)/g)].map((m) => parseFloat(m[1]));
  const cuts = ends.map((e, i) => [starts[i] + max / 2, e - max / 2]).filter(([x, y]) => y - x > 0.02);
  if (cuts.length) {
    // keep the audio between cuts: explicit trims joined with concat (no per-frame selection)
    const keep = [];
    let t = 0;
    for (const [x, y] of cuts) {
      keep.push([t, x]);
      t = y;
    }
    keep.push([t, before + 1]);
    const n = keep.length;
    const graph =
      `[0:a]asplit=${n}${keep.map((_, i) => `[s${i}]`).join("")};` +
      keep.map(([x, y], i) => `[s${i}]atrim=start=${x.toFixed(3)}:end=${y.toFixed(3)},asetpts=PTS-STARTPTS[k${i}]`).join(";") +
      `;${keep.map((_, i) => `[k${i}]`).join("")}concat=n=${n}:v=0:a=1[out]`;
    ffmpeg("-i", "public/vo_t.wav", "-filter_complex", graph, "-map", "[out]", "-ar", "48000", "public/vo_c.wav");
    voIn = "public/vo_c.wav";
  }
  const after = probe(voIn);
  console.log(`pauses capped at ${max}s: ${cuts.length} cut, ${before.toFixed(2)} s -> ${after.toFixed(2)} s`);
  if (cuts.length && before - after < 0.5 * cuts.reduce((s2, [x, y]) => s2 + y - x, 0)) console.log("WARNING: pause cap removed less than expected");
}
ffmpeg("-i", voIn, "-filter:a", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", "public/vo.mp3");
const voSeconds = probe("public/vo.mp3");
console.log(`voiceover: ${voSeconds.toFixed(2)} s after tempo`);

// 2. word timing
execFileSync("node", ["engine/transcribe.mjs", "public/vo.mp3", sbPath, "out/words.json"], {stdio: "inherit"});
const words = JSON.parse(fs.readFileSync("out/words.json", "utf8"));

// 3. sound library
const libFiles = {};
const want = new Set(sb.sfx.map((s) => s.id));
for (const sfx of want) {
  if (!lib.sfx[sfx]) throw new Error(`unknown sound effect ${sfx}`);
  const ext = /\.wav(\?|$)/i.test(lib.sfx[sfx]) ? "wav" : "mp3";
  await download(lib.sfx[sfx], `public/lib/${sfx}.${ext}`);
  libFiles[sfx] = `lib/${sfx}.${ext}`;
}
if (sb.music?.track) {
  await download(lib.music[sb.music.track], "public/lib/music.mp3");
  libFiles.music = "lib/music.mp3";
  console.log(`music ${sb.music.track}: ${probe("public/lib/music.mp3").toFixed(1)} s`);
}

// 4. props
const props = {storyboard: sb, words, audio: {vo: "vo.mp3", voSeconds, lib: libFiles}};
fs.writeFileSync("out/props.json", JSON.stringify(props));
console.log(`props written: ${words.length} words, last ends ${words[words.length - 1].end}s, ${Object.keys(libFiles).length} library files`);
