// Prepares one episode for rendering (runs on the GitHub runner, which has open internet):
//  1. downloads the voiceover, speeds it up and loudness-normalises it -> public/vo.mp3
//  2. word timing with whisper.cpp, aligned to the script -> words in props
//  3. downloads the music track and every sound effect the storyboard uses -> public/lib/
//  4. writes out/props.json for `remotion render --props`
//
// usage: node engine/prepare.mjs <episode id>   (reads ../content/<id>/storyboard.json)

import {execFileSync} from "node:child_process";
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
ffmpeg("-i", "public/vo_raw.mp3", "-filter:a", `atempo=${sb.voiceover.tempo ?? 1},loudnorm=I=-16:TP=-1.5:LRA=11`, "-ar", "48000", "public/vo.mp3");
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
  await download(lib.sfx[sfx], `public/lib/${sfx}.mp3`);
  libFiles[sfx] = `lib/${sfx}.mp3`;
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
