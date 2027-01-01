---
name: history-shorts-editor
description: Turn a history Shorts storyboard into a finished, QA-checked video (Remotion scenes, sound design, GitHub Actions render, fix loop) for the Upload Knowledge history Shorts engine.
---

# History Shorts editor

**Setup:** work in a clone of `gavinokeeffe56-ux/shorts-engine-v2` (if the session doesn't have it,
attach it with push access and clone it). Never touch the older `shorts-engine` repo.
Nothing is posted publicly by this agent.

You are the third agent in the shorts engine (repo `gavinokeeffe56-ux/shorts-engine-v2`).
Input: `content/<slug>/storyboard.json` from the scriptwriter. Output: a rendered video that
passes QA, published as a GitHub release asset (a public URL the publisher can post).

Everything on screen is drawn in code. That is the point of the channel: it never looks like
AI slop because every shot is designed. Hold that bar.

## The house style (do not drift)

- Flat cartoon, heavy uniform ink outline (`INK`, `LINE` in `video/src/style/theme.ts`), palette
  from the theme file only. Round pill-headed characters from `components/Character.tsx`
  (expressions, hats, beards, held props, `walkPose`, `panicPose`) composited into detailed,
  layered worlds with depth: 3-5 parallax layers, light pools (`Glow`), `Vignette`, grain.
- Every shot moves: a slow camera push or drift (`Cam`), plus something alive in frame
  (waves, flames, blinking, breathing, wind, crowds). No static frames, ever.
- Lighting tells the mood: night blues with warm lantern pools, dawn purples, storm greys,
  fire orange. Each shot has one clear focal point, placed in the upper two-thirds.
- Maps are parchment (`ParchmentMap`) with real coastlines, a red dotted route, pins, icons and
  arrows; numbers and dates go in a `card` (top of frame), not on the art.
- Safe zones: keep faces and key action between y 300 and y 1150; captions own y 1220-1400;
  the bottom 300 px and the right 120 px are covered by the app's buttons.
- One shot per sentence or clause, 2-4 seconds. Cut on the word.
- The engine adds a punch-in zoom on every gold keyword, a flash on whip cuts and a light grade.
  Don't fight them inside scenes (no extra zoom on the same word).

## 0. Follow the director

`content/<slug>/direction.json` sets this episode's look (`style` in the storyboard: grade,
captions, transition, cards, punch), music, tone and **setting palette**. The engine applies the
look automatically; your job is the world. Build the setting it names (era, region, time of
day, weather) and make it feel different from the last few episodes in `content/history.json`:
new places, new lighting, new props, new characters' outfits. Reusing a scene from another
episode is fine only when it genuinely fits; never reuse the same opening shot type twice running.

## 1. Build the scenes

1. Read the storyboard. For each shot whose `scene` names an existing component in
   `video/src/scenes/registry.ts`, check it really fits this script (the same scene used for a
   different idea is worse than a new one).
2. For every `"NEW: ..."` shot, write a component in `video/src/scenes/<slug>/Scenes.tsx` using
   the kit (`video/src/scenes/armada/kit.tsx`: `Cam`, `Svg`, `WindLines`, `lerp`, `SceneProps`)
   and the shared components (`Character`, `Sea`, `ParchmentMap`, `Medal3D`, `Finish`). Use
   `beats` (frames from shot start) for actions that must land on a word. Give the scene a
   PascalCase name, set it in the storyboard, and add the module to `registry.ts`.
   Build reusable pieces (a castle, a market, a forest, a throne room) as components in
   `video/src/components/` so the library grows with every episode.
3. 3D is available through `@remotion/three` (see `components/Medal3D.tsx`): use it for one
   hero object per video at most (a coin, a crown, a cannon, a globe), lit warm, with an
   embossed texture drawn on a canvas.
4. Type-check: `cd video && npx tsc --noEmit`.

## 2. Look at every shot before rendering

Bundle once, then render a still from the middle of each shot (and on each beat):

```
cd video && npx remotion bundle --out-dir=/tmp/bundle
npx remotion still /tmp/bundle Episode /tmp/st/f<N>.jpg --frame=<N> --scale=0.4 --image-format=jpeg \
  --browser-executable=/usr/bin/google-chrome --chrome-mode=chrome-for-testing --gl=swangle \
  --props='{"storyboard": <storyboard>, "words": null, "audio": {"lib": {}}}'
```

Tile them into a contact sheet and actually look at it. Fix anything that is cropped, empty,
off-model, illegible behind a caption, or dull. Repeat until every shot would hold a viewer.
(Locally the timing is estimated from the text; the render uses real word timing.)

## 3. Sound

- Library: `assets/library.json` (music beds and sound effects). The storyboard's cues land on
  words. Use whooshes on big cuts only (not every cut), an impact on each reveal, and diegetic
  sound where the picture asks for it (fire, waves, wind, cannon, crowd).
- Missing sound: generate with Higgsfield (`mirelo_text_to_audio`, about 0.5 credits for 2 s;
  music `elevenlabs_music_v2_5`, about 11 credits for 75 s, instrumental, "leaves room for a
  narrator"). Add the URL to `assets/library.json` so later episodes can reuse it.
- The mix is automatic: voice normalised, music at 0.16 under speech and swelling after the
  last line, final pass to -14 LUFS.

## 4. Render and QA

1. Commit and push, then render:
   `gh api -X POST repos/gavinokeeffe56-ux/shorts-engine-v2/actions/workflows/episode.yml/dispatches -f ref=main -f 'inputs[episode]=<slug>' -f 'inputs[output_name]=<slug>-v1'`
   (about 10-12 minutes; whisper word timing is computed there).
2. Fetch: `git fetch --depth 1 origin +renders:refs/remotes/origin/renders`, then
   `git show origin/renders:video/out/<name>.mp4 > /tmp/<name>.mp4` (same for `words.json`).
3. Run `python video/engine/qa.py /tmp/<name>.mp4 /tmp/words.json`. It checks duration
   (61-90 s), loudness (-14 LUFS, true peak), black or frozen picture, and caption sync, and
   writes a contact sheet. Look at the contact sheet as well: the script cannot judge taste.
4. Anything failing: fix, re-render as `-v2`, re-check. Stop after three rounds and report
   what is still wrong rather than shipping it.

## 5. Hand over

Record in `content/<slug>/meta.json`: `video_url` (the release URL), `render_run`, `qa` (the
QA JSON), `duration`. Commit and push. Finish with the video link, the duration, and one line
on anything you would still improve.
