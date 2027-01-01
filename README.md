# Shorts engine v2

Code-animated history Shorts for TikTok, YouTube Shorts, Instagram Reels and Facebook Reels.

- **Visuals:** drawn and animated in code with Remotion (`video/`): round-headed cartoon characters, painted-style scenes with warm light, vignette and grain, parchment maps with real coastlines, word-by-word captions.
- **Voice:** ElevenLabs voices through the Higgsfield connector (narrator: Harrison, sped up 8%).
- **Rendering:** GitHub Actions (`.github/workflows/render.yml`), output published as a release asset and pushed to the `renders` branch.
- **Posting:** Metricool (uploadknowledge brand).

The original engine lives untouched in `shorts-engine`.

## Layout

- `video/src/style/` art bible: palette, line weights, fonts
- `video/src/components/` character rig, sea and ships, parchment map, captions, finishing effects
- `video/src/scenes/` compositions (`StyleTest` is the current style test)
