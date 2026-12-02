// The canvas animation loop. The renderer is kept out of Lustre's virtual DOM:
// Gleam computes the full curve of every path once (whenever the code or
// `shape_slider` changes) and pushes it here via `setDrawing`. A single
// requestAnimationFrame loop owns the clock and, each frame, reveals a growing
// prefix of the precomputed points straight to the 2D context. So per frame
// there is no geometry work and no vdom diffing — just canvas strokes — which
// is what lets many paths animate at high frames per second.
//
// Values cross the Gleam/JS boundary directly — no JSON: a Gleam record arrives
// as an object with named fields, and a Gleam list is iterable.
//
// Sound Painter: as the clock passes each path's start, the path plays a note
// (sound.mjs) and glows while it sounds. Once a path is fully drawn, dragging
// the mouse across it plucks it like a string, and it wobbles as it rings.

import { playPath, pluckPath } from "./sound.mjs";

let canvas = null;
let ctx = null;
// { paths: [{ pts: Float64Array [x0,y0,...], thickness, color, start, end }] }
let drawing = null;
let rate = 1; // a multiple of normal speed; negative plays the drawing backward
let clock = 0; // the drawing's time, in tenths of a second, in [0, endClock]
let lastTs = 0;
let running = false;
let framesWithoutCanvas = 0;
// The clock on the previous frame, to find which paths it just passed. -1 after
// a reset, so paths that start at time 0 still play their notes.
let prevClock = -1;

const TENTHS_PER_SECOND = 10;
// At most this many notes start in one frame, so a drawing with hundreds of
// simultaneous paths doesn't produce a wall of noise.
const MAX_NOTES_PER_FRAME = 16;
// How a plucked line rings: wobble frequency (Hz), decay time (s), and how
// long (s) before it's drawn straight again.
const WOBBLE_HZ = 7;
const WOBBLE_DECAY = 0.6;
const WOBBLE_SECONDS = 2.5;
// A line can't be re-plucked more often than this (ms), so one drag that
// jitters across it doesn't machine-gun the note.
const PLUCK_COOLDOWN_MS = 120;
// How many frames (about 10 seconds' worth) to wait for the canvas to appear
// before reporting that it hasn't.
const MAX_FRAMES_WITHOUT_CANVAS = 600;

// Replace the drawing being animated. `pathList` is the List(RenderPath) built
// by render.gleam; each path's points are packed into a flat Float64Array so
// the per-frame draw loop touches only contiguous numbers.
export function setDrawing(pathList) {
  const paths = [];
  for (const p of pathList) {
    const flat = [];
    let sumY = 0;
    let count = 0;
    for (const q of p.points) {
      flat.push(q.x, q.y);
      sumY += q.y;
      count += 1;
    }
    paths.push({
      pts: new Float64Array(flat),
      thickness: p.thickness,
      color: p.color,
      start: p.start,
      end: p.end,
      // The path's height, which picks its note.
      avgY: count > 0 ? sumY / count : 0,
      // performance.now() until which the path glows (its note is sounding).
      glowUntil: 0,
      // When it was last plucked, and how far it swings when it wobbles.
      pluckAt: -Infinity,
      pluckAmp: 0,
    });
  }
  // Keep the current clock across drawing swaps: dragging the shape slider on an
  // already-finished drawing shows the new shape complete, rather than restarting.
  // `endClock` is the moment the last path finishes drawing, past which the frame
  // loop holds time still (see frame).
  drawing = { paths, endClock: drawingEndClock(paths) };
  if (!running) {
    running = true;
    lastTs = performance.now();
    requestAnimationFrame(frame);
  }
}

// The clock at which every path has fully drawn — the largest per-path finish
// time (u = 1). A path finishes at its `end` time, or right at `start` when it
// has no positive duration (end ≤ start, an instant path). An empty drawing
// has nothing to finish, so time runs on unbounded (Infinity).
function drawingEndClock(paths) {
  let end = Infinity;
  for (const p of paths) {
    const finish = Math.max(p.start, p.end);
    end = end === Infinity ? finish : Math.max(end, finish);
  }
  return end;
}

export function setSpeed(r) {
  rate = r;
}

// Jump the animation back to the start (empty canvas).
export function resetClock() {
  clock = 0;
  prevClock = -1;
}

function frame(ts) {
  // Cap dt so a backgrounded/paused tab can't jump the clock far ahead.
  const dt = Math.min((ts - lastTs) / 1000, 0.1);
  lastTs = ts;
  // The clock runs forward, each path drawing in over its window and then
  // staying; there is no loop back to an empty canvas. It is bounded at both
  // ends: reverse rewinds only as far as the start (0), and forward stops the
  // instant the last path has fully drawn (endClock), so time never runs on past
  // a finished drawing.
  clock += dt * rate * TENTHS_PER_SECOND;
  clock = clamp(clock, 0, drawing.endClock);
  playPassedNotes(prevClock, clock);
  prevClock = clock;
  render();
  requestAnimationFrame(frame);
}

// Play the note of every path whose start the clock just passed. Going
// backward, a path plays when the clock rewinds past its finish (the moment it
// starts to unwind), so reversing the speed plays the song backward.
function playPassedNotes(before, now) {
  if (now === before) return;
  const forward = now > before;
  const speed = Math.max(Math.abs(rate), 0.1);
  const wallNow = performance.now();
  let played = 0;
  for (const p of drawing.paths) {
    const finish = Math.max(p.start, p.end);
    const passed = forward
      ? before < p.start && p.start <= now
      : now < finish && finish <= before;
    if (!passed) continue;
    // A note lasts as long as its path takes to draw at the current speed;
    // instant paths get a short blip.
    const seconds = Math.max(p.end - p.start, 1.5) / TENTHS_PER_SECOND / speed;
    p.glowUntil = wallNow + seconds * 1000;
    if (played < MAX_NOTES_PER_FRAME) {
      playPath(p.avgY, seconds, p.thickness / 10);
      played += 1;
    }
  }
}

// Match the backing store to the element's CSS size (× device pixel ratio) so
// the drawing stays crisp; only touched when the size actually changes.
function ensureSize() {
  const dpr = window.devicePixelRatio || 1;
  const w = Math.round(canvas.clientWidth * dpr);
  const h = Math.round(canvas.clientHeight * dpr);
  if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
    canvas.width = w;
    canvas.height = h;
  }
}

// Find the page's canvas, which Lustre can add to the page after the first drawing
// arrives. Returns whether it is there.
function findCanvas() {
  const el = document.getElementById("animation-canvas");
  if (!el) {
    framesWithoutCanvas += 1;
    if (framesWithoutCanvas === MAX_FRAMES_WITHOUT_CANVAS) {
      console.error('The page has no <canvas id="animation-canvas"> element to draw on.');
    }
    return false;
  }
  if (el !== canvas) {
    canvas = el;
    ctx = canvas.getContext("2d");
    attachStrumming(canvas);
  }
  return true;
}

// ── Strumming ────────────────────────────────────────────────────────────────

// Where the mouse was on the last pointer event of a drag (world coordinates
// and time), or null when no button is held.
let strumFrom = null;

function attachStrumming(el) {
  el.addEventListener("pointerdown", (e) => {
    strumFrom = { ...toWorld(e), t: performance.now() };
    tap(strumFrom);
    try {
      el.setPointerCapture(e.pointerId);
    } catch (_) {}
  });
  el.addEventListener("pointermove", (e) => {
    if (!strumFrom) return;
    const to = { ...toWorld(e), t: performance.now() };
    strum(strumFrom, to);
    strumFrom = to;
  });
  const stop = () => {
    strumFrom = null;
  };
  el.addEventListener("pointerup", stop);
  el.addEventListener("pointercancel", stop);
  el.addEventListener("lostpointercapture", stop);
}

// The pointer's position in the drawing's 1000-unit world, centred on the origin.
function toWorld(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - rect.left) / rect.width) * 1000 - 500,
    y: ((e.clientY - rect.top) / rect.height) * 1000 - 500,
  };
}

// Pluck every fully drawn path the mouse crossed moving from a to b, in the
// order it crossed them, so one sweep across many lines plays an arpeggio.
function strum(a, b) {
  if (!drawing) return;
  const hits = [];
  for (const p of drawing.paths) {
    if (clock < Math.max(p.start, p.end)) continue; // not fully drawn yet
    const t = crossing(a, b, p.pts);
    if (t !== null) hits.push({ p, t });
  }
  if (hits.length === 0) return;
  hits.sort((h1, h2) => h1.t - h2.t);
  // Faster drags pluck harder: louder, and a wider wobble.
  const distance = Math.hypot(b.x - a.x, b.y - a.y);
  const speed = distance / Math.max(b.t - a.t, 1); // world units per ms
  const strength = clamp(speed / 2, 0.2, 1);
  const now = performance.now();
  hits.forEach(({ p }, i) => {
    if (now - p.pluckAt < PLUCK_COOLDOWN_MS) return;
    // Spread a multi-line strum over a few milliseconds, like a real strum.
    if (i === 0) pluck(p, strength, now);
    else setTimeout(() => pluck(p, strength, performance.now()), i * 12);
  });
}

// A click right on a fully drawn line plays it, like pressing a key. If the
// click touches several lines, the nearest one plays.
function tap(at) {
  if (!drawing) return;
  let best = null;
  let bestDistance = Infinity;
  for (const p of drawing.paths) {
    if (clock < Math.max(p.start, p.end)) continue; // not fully drawn yet
    const d = distanceTo(at, p.pts);
    // On the stroke itself, though thin lines get at least a 6-unit radius
    // so they're still easy to hit.
    if (d <= Math.max(p.thickness / 2, 6) && d < bestDistance) {
      best = p;
      bestDistance = d;
    }
  }
  if (best) pluck(best, 0.7, performance.now());
}

// Play a line as a plucked string with the given strength (0 to 1), and set
// it ringing.
function pluck(p, strength, now) {
  p.pluckAt = now;
  p.pluckAmp = 6 + 24 * strength;
  p.glowUntil = Math.max(p.glowUntil, now + 400);
  pluckPath(p.avgY, strength * (0.5 + p.thickness / 20));
}

// The distance from point a to the nearest point of the polyline pts.
function distanceTo(a, pts) {
  let best = Infinity;
  for (let i = 0; i + 3 < pts.length; i += 2) {
    const [x1, y1, x2, y2] = [pts[i], pts[i + 1], pts[i + 2], pts[i + 3]];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lengthSquared = dx * dx + dy * dy;
    const t =
      lengthSquared === 0
        ? 0
        : clamp(((a.x - x1) * dx + (a.y - y1) * dy) / lengthSquared, 0, 1);
    best = Math.min(best, Math.hypot(a.x - (x1 + t * dx), a.y - (y1 + t * dy)));
  }
  return best;
}

// Where along a→b (as a fraction in [0, 1]) the segment first crosses the
// polyline pts, or null if it doesn't.
function crossing(a, b, pts) {
  let best = null;
  for (let i = 0; i + 3 < pts.length; i += 2) {
    const t = segmentHit(a.x, a.y, b.x, b.y, pts[i], pts[i + 1], pts[i + 2], pts[i + 3]);
    if (t !== null && (best === null || t < best)) best = t;
  }
  return best;
}

// The fraction along p1→p2 where it crosses q1→q2, or null if they don't cross.
function segmentHit(x1, y1, x2, y2, x3, y3, x4, y4) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const ex = x4 - x3;
  const ey = y4 - y3;
  const denom = dx * ey - dy * ex;
  if (denom === 0) return null; // parallel
  const t = ((x3 - x1) * ey - (y3 - y1) * ex) / denom;
  const s = ((x3 - x1) * dy - (y3 - y1) * dx) / denom;
  return t >= 0 && t <= 1 && s >= 0 && s <= 1 ? t : null;
}

function render() {
  if (!findCanvas()) return;
  ensureSize();
  const w = canvas.width;
  const h = canvas.height;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);
  // Draw functions work in a 0..1000 world centred on the origin: scale it to
  // fill the canvas and translate (0, 0) to the middle, so positive coordinates
  // run toward the bottom-right corner.
  ctx.setTransform(w / 1000, 0, 0, h / 1000, w / 2, h / 2);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  // shadowBlur is in device pixels, unaffected by the transform.
  glowBlur = 14 * (window.devicePixelRatio || 1);
  wallNow = performance.now();
  for (const p of drawing.paths) {
    // Each path is revealed by a parameter u ∈ [0, 1] that advances at a steady
    // rate. A path is complete once u reaches 1.
    const u = penU(p);
    // `u` clamps to 0 both before a path starts and at the very instant it
    // does, so it can't tell "not yet" from "just begun". Gate on the start
    // time instead, so a just-begun path is shown at rest at u = 0
    // rather than staying hidden until the clock advances.
    if (clock >= p.start) {
      drawUpToU(p, u);
    }
  }
}

// How much of a path is revealed now: its parameter u ∈ [0, 1], advancing
// linearly from its start time to its end time — 0 before it starts, 1 once
// done. A path with no positive duration (end ≤ start) appears complete the
// moment it starts.
function penU(p) {
  const duration = p.end - p.start;
  if (duration <= 0) return clock >= p.start ? 1 : 0;
  const u = (clock - p.start) / duration;
  return u < 0 ? 0 : u > 1 ? 1 : u;
}

function clamp(x, lo, hi) {
  return x < lo ? lo : x > hi ? hi : x;
}

// Stroke the first `u` fraction of a path's polyline, interpolating the final
// partial segment so the curve reveals smoothly rather than a vertex at a time.
let glowBlur = 0;
let wallNow = 0;

function drawUpToU(p, u) {
  const pts = p.pts;
  const count = pts.length / 2;
  if (count < 2) return;
  // A path glows while its note sounds.
  const glowing = wallNow < p.glowUntil;
  if (glowing) {
    ctx.shadowColor = "#8fd3ff";
    ctx.shadowBlur = glowBlur;
  }
  // A fully drawn straight line that was just plucked bows out like a string.
  const ringing = (wallNow - p.pluckAt) / 1000;
  if (u >= 1 && count === 2 && ringing < WOBBLE_SECONDS) {
    drawWobble(p, ringing, glowing);
  } else {
    drawPrefix(p, u, glowing);
  }
  if (glowing) ctx.shadowBlur = 0;
}

// Stroke the line bent into a curve whose middle swings side to side,
// decaying like a string after it's plucked (t seconds ago).
function drawWobble(p, t, glowing) {
  const [ax, ay, bx, by] = p.pts;
  const len = Math.hypot(bx - ax, by - ay) || 1;
  // The unit normal to the line, and how far the middle is displaced now.
  const nx = -(by - ay) / len;
  const ny = (bx - ax) / len;
  const swing =
    p.pluckAmp * Math.sin(2 * Math.PI * WOBBLE_HZ * t) * Math.exp(-t / WOBBLE_DECAY);
  // A quadratic curve's midpoint sits halfway to its control point, so double it.
  const cx = (ax + bx) / 2 + nx * swing * 2;
  const cy = (ay + by) / 2 + ny * swing * 2;
  ctx.beginPath();
  ctx.moveTo(ax, ay);
  ctx.quadraticCurveTo(cx, cy, bx, by);
  ctx.lineWidth = p.thickness;
  ctx.strokeStyle = glowing ? "#ffffff" : p.color;
  ctx.stroke();
}

function drawPrefix(p, u, glowing) {
  const pts = p.pts;
  const count = pts.length / 2;
  const segs = count - 1;
  const f = u * segs;
  const k = Math.min(segs, Math.floor(f));
  ctx.beginPath();
  ctx.moveTo(pts[0], pts[1]);
  for (let i = 1; i <= k; i++) ctx.lineTo(pts[2 * i], pts[2 * i + 1]);
  const frac = f - k;
  if (k < segs && frac > 0) {
    const ax = pts[2 * k];
    const ay = pts[2 * k + 1];
    const bx = pts[2 * k + 2];
    const by = pts[2 * k + 3];
    ctx.lineTo(ax + (bx - ax) * frac, ay + (by - ay) * frac);
  }
  ctx.lineWidth = p.thickness;
  ctx.strokeStyle = glowing ? "#ffffff" : p.color;
  ctx.stroke();
}

