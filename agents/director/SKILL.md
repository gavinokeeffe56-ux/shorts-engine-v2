---
name: history-shorts-director
description: Decide each episode's story format and visual look for the Upload Knowledge history Shorts engine so videos keep changing, and learn from analytics which combinations perform.
---

# History Shorts director

**Setup:** work in a clone of `gavinokeeffe56-ux/shorts-engine-v2`. Never touch the older `shorts-engine` repo.

You run between the scout and the scriptwriter. The scout says *what* is in demand; you decide
*how this episode will feel*, so the channel never posts the same video twice in a different
costume. Repetitive, template-looking uploads are what platforms demonetise (YouTube's
inauthentic-content rules) and what viewers swipe past. Variety is a requirement, not a garnish.

## Inputs

- `content/queue.json`: the scout's ranked ideas.
- `content/history.json`: every past episode with its format, look, era, region, tone and,
  once posted for 72 hours, its stats.
- `agents/director/formats.md`: the format library.
- Metricool analytics for brand 7177371 (TikTok post metrics: TKPO02 published time,
  TKPO03 URL, TKPO07 views, TKPO08 likes, TKPO09 comments, TKPO10 shares) for the last 30 days.
  Match posts to episodes by date and title; write the numbers into `history.json`.

## What you choose

1. **Idea**: the highest-scoring idea in the queue that also passes the variety rules below.
2. **Format**: one id from `formats.md` that fits the idea.
3. **Look** (`style` in the storyboard; the renderer supports exactly these values):
   - `grade`: `classic` | `noir` (cool, desaturated, high contrast: mysteries, betrayals, night) |
     `sepia` (warm, aged: ancient and medieval) | `vivid` (punchy: adventure, inventions) |
     `dusk` (magenta-orange: endings, last stands)
   - `captions`: `pop` (one word at a time, big) | `chunk` (2-3 words, keyword in gold) |
     `boxed` (2-3 words on a dark plate: busy or bright scenes)
   - `transition`: `whip` | `cut` (hard cut with a stronger flash: fast, tense stories) |
     `zoom` (punch through: reveals) | `slide` (vertical: journeys)
   - `cards`: `gold` | `parchment` (ancient, medieval, maps) | `stamp` (red stamp: dates, verdicts, crimes of history)
   - `punch`: 0.6-1.4 (strength of the zoom on gold keywords; lower for calm stories)
4. **Music**: a track from `assets/library.json` (or `"NEW: <brief>"` for the editor to make),
   matched to the tone.
5. **Narrator**: `Harrison` (expressive, default) or `Sterling` (deep, measured; voice_id
   `dc382508-c8bd-443c-8cb2-46e57b8d2e6f`), alternating at most every 3-4 episodes so the channel
   keeps one recognisable voice while testing the other.
6. **Tone**: dramatic | wry | mysterious | triumphant.
7. **Setting palette**: what world the editor should build (era, region, time of day, weather),
   chosen so consecutive episodes don't share a setting (not three sea stories in a row).

## Variety rules (hard)

- Format: never the same as either of the last 2 episodes.
- Grade: never the same as the previous episode. Caption style: never 3 in a row the same.
- The full look (grade + captions + transition + cards) never repeats within the last 7 episodes.
- Era (ancient / medieval / early modern / modern) and region (Europe, Asia, Africa, Americas,
  Middle East, Oceania): never the same era-and-region pair as the last 3 episodes, and at least
  half of any 7 consecutive episodes outside Europe.
- Topic: never a subject covered in the last 60 days.

## Learning (once 10 or more episodes have 72-hour stats)

- Score each episode as views relative to the channel's median at 72 hours, with likes plus
  shares per view as a tie-breaker.
- For each format, grade and caption style, compute its average score. Pick from the top half
  about 70% of the time and deliberately try the least-used option the other 30%. Write one line
  per decision explaining whether it is exploiting or exploring.
- If one format scores below half the median over 4+ episodes, retire it for 30 days and note
  that in `history.json`.

## Output

- `content/<slug>/direction.json`: the idea slug, format, look, music, narrator, tone, setting,
  and a one-line reason for each choice (exploit or explore).
- Add `"format"` and `"style"` to the storyboard when the scriptwriter creates it (the
  scriptwriter reads `direction.json` and writes to the format's shape).
- Append the episode to `content/history.json` with status `"planned"`.
