"""Trend collector for the scout agent (runs on GitHub Actions, free, no API keys).

What it does:
  1. Searches YouTube Shorts (uploaded this month) for every query in scout/config.json.
  2. For every channel that shows up, reads its Shorts tab to get the channel's median views.
  3. Scores each video: outlier = views / channel median, plus weighted virality
     ln(views/subs) * ln(subs) when the subscriber count is known.
  4. Tries TikTok watchlist accounts too (yt-dlp; TikTok sometimes blocks this: failures are logged, not fatal).
  5. Writes scout/data/<date>.json, sorted by outlier score.

usage: python scout/collect.py [--max-per-query 40]
"""

import json, math, statistics, subprocess, sys, datetime, os, re
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.abspath(__file__))
CFG = json.load(open(os.path.join(ROOT, "config.json")))
MAX = int(sys.argv[sys.argv.index("--max-per-query") + 1]) if "--max-per-query" in sys.argv else 40
SP_MONTH_SHORT = "EgQIBBgB"  # search filter: uploaded this month + under 4 minutes


def ytdlp(url, extra=()):
    cmd = ["yt-dlp", "-J", "--flat-playlist", "--no-warnings", "--ignore-errors", *extra, url]
    try:
        out = subprocess.run(cmd, capture_output=True, text=True, timeout=180)
        return json.loads(out.stdout) if out.stdout.strip() else None
    except Exception as e:  # noqa: BLE001
        print("yt-dlp failed", url, e, file=sys.stderr)
        return None


def search(q):
    url = "https://www.youtube.com/results?search_query=" + q.replace(" ", "+") + "&sp=" + SP_MONTH_SHORT
    data = ytdlp(url, ["--playlist-end", str(MAX)])
    rows = []
    for e in (data or {}).get("entries", []) or []:
        if not e or not e.get("id"):
            continue
        rows.append({
            "platform": "youtube",
            "id": e["id"],
            "url": f"https://www.youtube.com/shorts/{e['id']}",
            "title": e.get("title"),
            "views": e.get("view_count") or 0,
            "duration": e.get("duration"),
            "channel": e.get("channel") or e.get("uploader"),
            "channel_url": e.get("channel_url") or e.get("uploader_url"),
            "query": q,
        })
    return rows


def channel_stats(channel_url):
    if not channel_url:
        return None
    data = ytdlp(channel_url.rstrip("/") + "/shorts", ["--playlist-end", "30"])
    if not data:
        return None
    views = [e.get("view_count") for e in data.get("entries") or [] if e and e.get("view_count")]
    subs = data.get("channel_follower_count")
    return {"median": statistics.median(views) if views else None, "n": len(views), "subs": subs}


def tiktok_account(handle):
    data = ytdlp(f"https://www.tiktok.com/@{handle}", ["--playlist-end", "30"])
    if not data:
        return []
    entries = [e for e in data.get("entries") or [] if e]
    views = [e.get("view_count") for e in entries if e.get("view_count")]
    med = statistics.median(views) if views else None
    rows = []
    for e in entries:
        v = e.get("view_count") or 0
        rows.append({
            "platform": "tiktok",
            "id": e.get("id"),
            "url": e.get("url") or e.get("webpage_url") or f"https://www.tiktok.com/@{handle}/video/{e.get('id')}",
            "title": e.get("title") or e.get("description"),
            "views": v,
            "duration": e.get("duration"),
            "channel": handle,
            "channel_median": med,
            "outlier": round(v / med, 2) if med else None,
            "timestamp": e.get("timestamp"),
        })
    return rows


def main():
    with ThreadPoolExecutor(6) as ex:
        results = list(ex.map(search, CFG["queries"]))
    videos = {}
    for rows in results:
        for r in rows:
            if r["duration"] and r["duration"] > 180:
                continue
            videos.setdefault(r["id"], r)
    channels = {v["channel_url"] for v in videos.values() if v.get("channel_url")}
    print(f"{len(videos)} shorts from {len(channels)} channels across {len(CFG['queries'])} queries")
    with ThreadPoolExecutor(6) as ex:
        stats = dict(zip(channels, ex.map(channel_stats, channels)))
    for v in videos.values():
        s = stats.get(v.get("channel_url")) or {}
        v["channel_median"] = s.get("median")
        v["subs"] = s.get("subs")
        v["outlier"] = round(v["views"] / s["median"], 2) if s.get("median") else None
        if v["subs"] and v["subs"] > 1 and v["views"] > v["subs"]:
            v["virality"] = round(math.log(v["views"] / v["subs"]) * math.log(v["subs"]), 1)
    tiktok, tiktok_errors = [], []
    for h in CFG.get("tiktok_watchlist", []):
        rows = tiktok_account(h)
        (tiktok.extend(rows) if rows else tiktok_errors.append(h))
    out = {
        "date": datetime.date.today().isoformat(),
        "niche": CFG["niche"],
        "youtube": sorted(videos.values(), key=lambda v: (v.get("outlier") or 0), reverse=True),
        "tiktok": sorted(tiktok, key=lambda v: (v.get("outlier") or 0), reverse=True),
        "tiktok_unreachable": tiktok_errors,
    }
    os.makedirs(os.path.join(ROOT, "data"), exist_ok=True)
    path = os.path.join(ROOT, "data", f"{out['date']}.json")
    json.dump(out, open(path, "w"), indent=1)
    top = [v for v in out["youtube"] if v.get("outlier")][:15]
    for v in top:
        print(f"{v['outlier']:>7}x {v['views']:>10,}  {v['channel'][:24]:<24} {v['title'][:70]}")
    print(f"tiktok rows: {len(tiktok)}; unreachable: {tiktok_errors}")
    print("wrote", path)


if __name__ == "__main__":
    main()
