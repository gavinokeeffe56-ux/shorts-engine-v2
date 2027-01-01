# Daily run: one history Short, made and scheduled

Nobody is watching this run. Make reasonable calls yourself, never ask questions, and finish
with one `SendUserMessage` to Gavin. Load `SendUserMessage` with ToolSearch at the start.

## 0. Setup

1. Attach `gavinokeeffe56-ux/shorts-engine-v2` with push access (`add_repo`) and clone it.
   Never touch the older `gavinokeeffe56-ux/shorts-engine` repo.
2. `cd video && npm ci` (and `pip install --break-system-packages yt-dlp` if you need the collector locally).
3. Read every agent file before starting: `agents/scout/SKILL.md`, `agents/director/SKILL.md`,
   `agents/director/formats.md`, `agents/scriptwriter/SKILL.md`, `agents/editor/SKILL.md`.
   They are the instructions for each stage; follow them in full.

## 1. Pre-flight (stop early, cheaply)

- Get the date in America/Los_Angeles.
- Metricool brand **7177371** (uploadknowledge), timezone America/Los_Angeles. `getScheduledPosts`
  for the next 4 days. The target slot is **18:00 on the first day from today that has no
  scheduled post**. If two or more posts are already queued ahead, make nothing and report that.
- Higgsfield balance (`balance`): you need at least 15 credits. If it's lower, make nothing and
  tell Gavin how many are left.

## 2. Stages

1. **Scout** (`agents/scout/SKILL.md`). Spend caps per run: Virlo at most $2, vidIQ at most
   5 credits and only if its balance is at least 10. If no discovery source is available, pick
   from `content/queue.json`; if that is empty, research evergreen history stories yourself
   (WebSearch) and mark them `"evidence": "evergreen, no trend data"`. Never invent trend data.
2. **Director** (`agents/director/SKILL.md`): format, look, music, narrator, tone, setting. Its
   variety rules are hard rules.
3. **Scriptwriter** (`agents/scriptwriter/SKILL.md`): script, sources, voiceover, storyboard.
4. **Fact-check gate**: start one separate agent with the Agent tool that has not seen your
   work. Give it `script.txt`, `sources.md`, every top card and caption mapping, and the title,
   caption and first comment you plan to post. It re-checks every claim against the sources
   (and searches further where a source is thin) and returns PASS or FIX per claim. Apply every
   FIX, then have it check the changed lines again. If any claim still fails, rewrite or drop it;
   if the story no longer works, go back to step 1 with the next idea (at most once).
5. **Editor** (`agents/editor/SKILL.md`): scenes, stills check, sound, render, `qa.py`, fix loop.
   The video must pass `qa.py` **and** your look at its contact sheet.

## 3. Post (only if every gate passed)

`createScheduledPost` on blog 7177371 at the target slot, `autoPublish: true`, media = the
release URL of the final render.

- **TikTok** (always): `text` = one or two sentences that tease the story without spoiling the
  twist, then 4-5 hashtags (always `#history`, plus topic tags). `firstCommentText` = one extra
  sourced fact ending in a question viewers can answer in a few words. `tiktokData`:
  `{"title": <hook, under 90 characters>, "privacyOption": "PUBLIC_TO_EVERYONE",
  "disableComment": false, "disableDuet": false, "disableStitch": false,
  "commercialContentThirdParty": false, "commercialContentOwnBrand": false,
  "autoAddMusic": false, "photoCoverIndex": 0, "isAigc": true}`.
- **YouTube Shorts (always, alongside TikTok):** the owner approved the brand's connected channel,
  `UCi8oDinmbnVPe4XwDAzXGIA` (frameclips7), for the daily Shorts from 2026-12-21 on. Check
  `getBrandSettings` → `networksData.youtubeData` every run; if YouTube is missing, post TikTok only
  and say so in the report. Add the `youtube` provider with `youtubeData`: `{"title": <hook> + " #shorts"
  (under 100 characters), "type": "short", "privacy": "public", "category": "EDUCATION",
  "madeForKids": false, "isAiGeneratedContent": false, "tags": [...]}`. If a different channel ID ever
  appears there, post TikTok only and flag it in the report rather than posting to an unknown channel.
- **Instagram Reels**: only if an Instagram account appears in the brand's `networksData`
  (`instagramData: {"type": "REEL", "showReelOnFeed": true}`).

If any gate failed, do **not** schedule. Keep the work in the repo and explain in the report.

## 4. Log and learn

- Update `content/history.json`: status (`scheduled` or `held`), title, format, style, music,
  narrator, tone, era, region, setting, video URL, the Metricool post id and planner link.
- For past episodes now 72+ hours old, pull their TikTok stats from Metricool
  (`getAnalyticsDataByMetrics`, metrics TKPO02, TKPO03, TKPO07, TKPO08, TKPO09, TKPO10) and fill
  `stats_72h`. The director uses these from episode 10 onward.
- Commit and push everything (episode folder, scenes, history, queue, library).

## 5. Report (one SendUserMessage)

Title and hook; format and look (with the director's one-line reasons); the video link;
networks and scheduled time (or why it was held); fact-check summary (claims checked, fixes);
QA result; credits used (Higgsfield, vidIQ, Virlo) and left; and one line on yesterday's post
performance if stats exist. Plain, short, no emoji.

## Guardrails

- Never post to any Metricool brand other than 7177371, and on YouTube only to the approved channel `UCi8oDinmbnVPe4XwDAzXGIA`.
- Never spend more than 15 Higgsfield credits, 5 vidIQ credits or $2 of Virlo in a run;
  never top up, upgrade or change plans.
- Never mention Pegasus, Gavin's name or anything personal in a post or in the public repo.
- No paid-partnership or branded-content flags. No politics, religion controversies, graphic
  violence as a payoff, or conspiracy theories.
