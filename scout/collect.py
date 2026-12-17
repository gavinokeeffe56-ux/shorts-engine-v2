"""Trend collector for the scout agent (runs on GitHub Actions, free, no API keys).

What it does:
  1. Searches YouTube Shorts (uploaded this month) for every query in scout/config.json.
  2. Reads full metadata for the 150 strongest (upload date, subscribers, likes, comments).
  3. Scores each video: weighted virality ln(views/subs) * ln(subs), views per subscriber,
     views per day since upload.
  4. Tries TikTok watchlist accounts too (yt-dlp; TikTok sometimes blocks this: failures are logged, not fatal).
  5. Writes scout/data/<date>.json, sorted by outlier score.

usage: python scout/collect.py [--max-per-query 40]
"""

import json, math, statistics, subprocess, sys, datetime, os, re
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.abspath(__file__))
CFG = json.load(open(os.path.join(ROOT, "config.json")))
MAX = int(sys.argv[sys.argv.index("--max-per-query") + 1]) if "--max-per-query" in sys.argv else 40
META_ERRORS = []
SP = "CAMSAggE"  # search filter: sort by views, uploaded this month (Shorts are kept by duration)


def ytdlp(url, extra=()):
    cmd = ["yt-dlp", "-J", "--flat-playlist", "--no-warnings", "--ignore-errors", *extra, url]
    try:
        out = subprocess.run(cmd, capture_output=True, text=True, timeout=180)
        return json.loads(out.stdout) if out.stdout.strip() else None
    except Exception as e:  # noqa: BLE001
        print("yt-dlp failed", url, e, file=sys.stderr)
        return None


def search(q):
    url = "https://www.youtube.com/results?search_query=" + q.replace(" ", "+") + "&sp=" + SP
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


def channel_shorts(channel_url, n=15):
    """Recent Shorts of one channel, with full metadata, and each one's outlier vs the channel median."""
    data = ytdlp(channel_url.rstrip("/") + "/shorts", ["--playlist-end", str(n)])
    ids = [e["id"] for e in (data or {}).get("entries") or [] if e and e.get("id")]
    with ThreadPoolExecutor(6) as ex:
        metas = list(ex.map(video_meta, ids))
    rows = []
    for vid, m in zip(ids, metas):
        if not m or not m.get("view_count"):
            continue
        rows.append({"platform": "youtube", "id": vid, "url": f"https://www.youtube.com/shorts/{vid}", "title": m.get("title"),
                     "views": m["view_count"], "duration": m.get("duration"), "channel": m.get("channel"), "channel_url": channel_url,
                     "subs": m.get("channel_follower_count"), "upload_date": m.get("upload_date"), "likes": m.get("like_count"),
                     "comments": m.get("comment_count"), "tags": (m.get("tags") or [])[:12], "source": "watchlist"})
    med = statistics.median([r["views"] for r in rows]) if rows else None
    for r in rows:
        r["outlier"] = round(r["views"] / med, 2) if med else None
    return rows


def video_meta(vid):
    """Full metadata for one Short: upload date, subscribers, likes, comments."""
    cmd = ["yt-dlp", "-J", "--skip-download", "--no-warnings", f"https://www.youtube.com/shorts/{vid}"]
    try:
        out = subprocess.run(cmd, capture_output=True, text=True, timeout=90)
        d = json.loads(out.stdout) if out.stdout.strip() else None
        if not d:
            META_ERRORS.append(out.stderr.strip()[-200:])
    except Exception as e:  # noqa: BLE001
        META_ERRORS.append(str(e)[:200])
        return None
    if not d:
        return None
    return {k: d.get(k) for k in ("upload_date", "channel_follower_count", "like_count", "comment_count", "view_count", "duration", "description", "tags", "title", "channel", "channel_url")}


def tiktok_tag(tag):
    """Top posts of a TikTok hashtag page (used to discover accounts for the watchlist)."""
    data = ytdlp(f"https://www.tiktok.com/tag/{tag}", ["--playlist-end", "40"])
    rows = []
    for e in (data or {}).get("entries") or []:
        if not e:
            continue
        rows.append({"platform": "tiktok", "id": e.get("id"), "url": e.get("url") or e.get("webpage_url"), "title": e.get("title") or e.get("description"),
                     "views": e.get("view_count") or 0, "channel": e.get("uploader") or e.get("channel"), "timestamp": e.get("timestamp"), "tag": tag})
    return rows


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
            if r["duration"] and r["duration"] > 90:
                continue
            videos.setdefault(r["id"], r)
    per_query = {}
    for rows in results:
        for r in rows:
            per_query[r["query"]] = per_query.get(r["query"], 0) + 1
    sample = next(iter(results[0]), None) if results and results[0] else None
    print("sample search entry:", json.dumps(sample)[:400] if sample else None)
    print(f"{len(videos)} shorts across {len(CFG['queries'])} queries; per query: {per_query}")
    # full metadata for the strongest candidates only (keeps the run short and polite)
    cand = sorted(videos.values(), key=lambda v: v["views"] or 0, reverse=True)[:150]
    with ThreadPoolExecutor(8) as ex:
        metas = list(ex.map(lambda v: video_meta(v["id"]), cand))
    today = datetime.date.today()
    for v, m in zip(cand, metas):
        if not m:
            continue
        v["subs"] = m["channel_follower_count"]
        v["likes"], v["comments"] = m["like_count"], m["comment_count"]
        v["views"] = m["view_count"] or v["views"]
        v["duration"] = m["duration"] or v["duration"]
        v["tags"] = (m["tags"] or [])[:12]
        v["description"] = (m["description"] or "")[:300]
        if m["upload_date"]:
            up = datetime.datetime.strptime(m["upload_date"], "%Y%m%d").date()
            v["upload_date"] = up.isoformat()
            v["views_per_day"] = round(v["views"] / max(1, (today - up).days), 0)
        if v["subs"] and v["subs"] > 1 and v["views"] > v["subs"]:
            v["virality"] = round(math.log(v["views"] / v["subs"]) * math.log(v["subs"]), 1)
        if v["subs"]:
            v["outlier"] = round(v["views"] / max(1, v["subs"]), 2)  # views per subscriber
    # watchlist channels (seeded from reference videos), each Short scored against its own channel
    watch = list(CFG.get("youtube_watchlist", []))
    with ThreadPoolExecutor(4) as ex:
        for m in ex.map(video_meta, [u.split("/")[-1].split("v=")[-1] for u in CFG.get("youtube_seed_videos", [])]):
            if m and m.get("channel_url") and m["channel_url"] not in watch:
                watch.append(m["channel_url"])
    print("youtube watchlist:", watch)
    watch_rows = []
    for ch in watch:
        watch_rows.extend(channel_shorts(ch))
    for r in watch_rows:
        if r.get("upload_date") and len(r["upload_date"]) == 8:
            up = datetime.datetime.strptime(r["upload_date"], "%Y%m%d").date()
            r["upload_date"] = up.isoformat()
            r["views_per_day"] = round(r["views"] / max(1, (today - up).days))
        if r.get("subs") and r["subs"] > 1 and r["views"] > r["subs"]:
            r["virality"] = round(math.log(r["views"] / r["subs"]) * math.log(r["subs"]), 1)
    tiktok, tiktok_errors = [], []
    for h in CFG.get("tiktok_watchlist", []):
        rows = tiktok_account(h)
        (tiktok.extend(rows) if rows else tiktok_errors.append(h))
    tag_rows = []
    for t in CFG.get("tiktok_tags", []):
        rows = tiktok_tag(t)
        print(f"tag #{t}: {len(rows)} posts")
        tag_rows.extend(rows)
    authors = {}
    for r in tag_rows:
        if r["channel"]:
            authors.setdefault(r["channel"], []).append(r["views"])
    discovered = sorted(((a, max(v), len(v)) for a, v in authors.items()), key=lambda x: -x[1])[:40]
    out = {
        "date": datetime.date.today().isoformat(),
        "niche": CFG["niche"],
        "youtube_watchlist": sorted(watch_rows, key=lambda v: (v.get("outlier") or 0), reverse=True),
        "youtube": sorted(videos.values(), key=lambda v: (v.get("virality") or 0, v.get("views") or 0), reverse=True),
        "tiktok": sorted(tiktok, key=lambda v: (v.get("outlier") or 0), reverse=True),
        "tiktok_unreachable": tiktok_errors,
        "tiktok_tags": sorted(tag_rows, key=lambda v: v["views"], reverse=True),
        "tiktok_discovered_accounts": [{"handle": a, "best_views": b, "posts_in_tags": n} for a, b, n in discovered],
    }
    os.makedirs(os.path.join(ROOT, "data"), exist_ok=True)
    path = os.path.join(ROOT, "data", f"{out['date']}.json")
    json.dump(out, open(path, "w"), indent=1)
    for v in out["youtube"][:20]:
        print(f"{v.get('virality') or '-':>6} {v['views']:>11,} {str(v.get('subs')):>9} {v.get('upload_date') or '':<10} {(v['channel'] or '')[:20]:<20} {(v['title'] or '')[:60]}")
    print("-- watchlist outliers")
    for v in out["youtube_watchlist"][:15]:
        print(f"{v.get('outlier')}x {v['views']:>11,} {v.get('upload_date') or '':<10} {(v['channel'] or '')[:20]:<20} {(v['title'] or '')[:60]}")
    print(f"metadata failures: {len(META_ERRORS)}; first: {META_ERRORS[:2]}")
    print(f"tiktok rows: {len(tiktok)}; unreachable: {tiktok_errors}")
    print("wrote", path)


if __name__ == "__main__":
    main()
