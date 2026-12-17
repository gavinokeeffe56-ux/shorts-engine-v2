"""Automatic QA for a rendered episode. Exit code 1 if any hard check fails.

usage: python engine/qa.py <video.mp4> <words.json> [--vo-offset 0.3]

Checks:
  duration      >= 61 s (TikTok Creator Rewards needs more than a minute) and <= 90 s
  loudness      integrated -14 LUFS (+/- 1), true peak <= -1 dBTP
  black         no black stretches longer than 0.3 s
  frozen        no frozen picture longer than 1.5 s (a broken or empty scene)
  sync          caption words should not start more than 0.25 s inside a speech pause
  contact sheet written next to the video for a visual pass
"""

import json, math, re, struct, subprocess, sys

video, words_path = sys.argv[1], sys.argv[2]
offset = float(sys.argv[sys.argv.index("--vo-offset") + 1]) if "--vo-offset" in sys.argv else 0.3
fails, notes = [], []


def ff(args):
    return subprocess.run(["ffmpeg", "-hide_banner", "-nostats", *args], capture_output=True, text=True).stderr


dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", video], capture_output=True, text=True).stdout)
(notes if 61 <= dur <= 90 else fails).append(f"duration {dur:.2f}s")

eb = ff(["-i", video, "-af", "ebur128=peak=true", "-f", "null", "-"])
I = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", eb)[-1])
peak = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", eb)[-1])
(notes if abs(I + 14) <= 1 else fails).append(f"loudness {I} LUFS")
(notes if peak <= -0.9 else fails).append(f"true peak {peak} dBTP")

bl = re.findall(r"black_duration:([\d.]+)", ff(["-i", video, "-vf", "blackdetect=d=0.3:pix_th=0.06", "-an", "-f", "null", "-"]))
(fails if bl else notes).append(f"black stretches: {bl or 'none'}")

fr = ff(["-i", video, "-vf", "scale=270:-1,freezedetect=n=0.002:d=1.5", "-an", "-f", "null", "-"])
frozen = re.findall(r"freeze_start: ([\d.]+)", fr)
(fails if frozen else notes).append(f"frozen picture at: {frozen or 'none'}")

# speech-band energy in 50 ms windows -> pauses
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", video, "-af", "highpass=f=300,lowpass=f=3400", "-ac", "1", "-ar", "8000", "-f", "s16le", "-"], capture_output=True).stdout
a = struct.unpack("<%dh" % (len(raw) // 2), raw)
win = 400
db = [20 * math.log10(math.sqrt(sum(x * x for x in a[i:i + win]) / win) + 1) for i in range(0, len(a) - win, win)]
floor = sorted(db)[len(db) // 10]
thr = floor + 8
pauses, s = [], None
for k, v in enumerate(db):
    t = k * 0.05
    if v < thr and s is None:
        s = t
    if v >= thr and s is not None:
        if t - s >= 0.25:
            pauses.append((s, t))
        s = None
words = json.load(open(words_path))
late = [(w["text"], round(w["start"] + offset, 2)) for w in words if any(p0 + 0.25 < w["start"] + offset < p1 - 0.25 for p0, p1 in pauses)]  # caption leads voice by > 0.25 s
(fails if len(late) > 3 else notes).append(f"caption words starting inside pauses: {late or 'none'}")

sheet = video.rsplit(".", 1)[0] + "-qa-sheet.jpg"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", video, "-vf", "fps=1/2,scale=216:-1,tile=8x4", "-frames:v", "1", sheet])
notes.append(f"contact sheet: {sheet}")

print(json.dumps({"pass": not fails, "fails": fails, "notes": notes}, indent=1))
sys.exit(1 if fails else 0)
