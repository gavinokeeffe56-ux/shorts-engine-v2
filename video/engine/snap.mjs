// Snap whisper word timings to the pauses measured in the voiceover.
// whisper.cpp often stretches a word across the silence before it, or parks a word
// inside a pause. Rules, per pause [a, b]:
//  - a word that sits mostly inside the pause moves to just after it (b)
//  - a word that starts inside the pause starts at b
//  - a word that runs into the pause ends at a
// Then any word left too short is re-timed together with the words after it,
// sharing their combined span by letter count.

export const snapToPauses = (words, pauses, {pad = 0.03, min = 0.09, avg = 0.16} = {}) => {
  const t = words.map((w) => ({...w}));
  for (const [a, b] of pauses) {
    for (const w of t) {
      const dur = Math.max(1e-6, w.end - w.start);
      const overlap = Math.max(0, Math.min(w.end, b) - Math.max(w.start, a));
      if (overlap / dur >= 0.5 && w.start >= a - 0.25) {
        w.start = b;
        w.end = b;
      } else if (w.start >= a - pad && w.start < b) w.start = b;
      else if (w.end > a && w.end <= b + pad && w.start < a) w.end = a;
    }
  }
  for (let i = 0; i < t.length; i++) {
    if (i && t[i].start < t[i - 1].end) t[i].start = t[i - 1].end;
    if (t[i].end < t[i].start) t[i].end = t[i].start;
  }
  const letters = (s) => s.replace(/[^a-z0-9]/gi, "").length + 1;
  for (let i = 0; i < t.length; i++) {
    if (t[i].end - t[i].start >= min) continue;
    let hi = i;
    while (hi + 1 < t.length && t[hi].end - t[hi].start < min) hi++;
    // borrow time from the following words until the run averages a natural pace
    let donors = 0;
    while (hi + 1 < t.length && donors < 3 && (t[hi].end - t[i].start) / (hi - i + 1) < avg) {
      hi++;
      donors++;
    }
    const t0 = t[i].start;
    const t1 = Math.max(t[hi].end, t0 + min * (hi - i + 1));
    const ws = t.slice(i, hi + 1).map((w) => letters(w.text));
    const tot = ws.reduce((x, y) => x + y, 0);
    let acc = t0;
    for (let k = i; k <= hi; k++) {
      const d = ((t1 - t0) * ws[k - i]) / tot;
      t[k].start = +acc.toFixed(3);
      t[k].end = +(acc + d).toFixed(3);
      acc += d;
    }
    i = hi;
  }
  return t;
};
