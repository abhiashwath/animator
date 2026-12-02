// Sound Painter's audio engine, built on the browser's Web Audio API.
//
// canvas.mjs calls playPath/pluckPath as paths are drawn or strummed; the Gleam
// app sets the key, scale, instrument, and mute state through music.gleam.
//
// Pitch model: a path's height picks a scale degree. Every SCALE_STEP world
// units up the canvas is one step up the scale, and y = 0 is the root of the
// chosen key in octave 4. The `note(degree)` builtin returns exactly the y for
// a degree, so composed melodies land on the intended notes.

export const SCALE_STEP = 40;

const SCALES = {
  major: [0, 2, 4, 5, 7, 9, 11],
  minor: [0, 2, 3, 5, 7, 8, 10],
  pentatonic: [0, 2, 4, 7, 9],
  blues: [0, 3, 5, 6, 7, 10],
  chromatic: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
};

let key = 0; // semitones above C
let scale = "major";
let instrument = "triangle";
let muted = false;

let audio = null;
let master = null;

export function setKey(k) {
  key = k;
}

export function setScale(s) {
  if (s in SCALES) scale = s;
}

export function setInstrument(i) {
  instrument = i;
}

export function setMuted(m) {
  muted = m;
  if (master) master.gain.value = m ? 0 : 0.6;
}

// Browsers only let a page start audio after the user interacts with it, so
// create (or resume) the AudioContext on the first click or key press.
function unlock() {
  ensureAudio();
  if (audio && audio.state === "suspended") audio.resume();
}
if (typeof document !== "undefined") {
  document.addEventListener("pointerdown", unlock, true);
  document.addEventListener("keydown", unlock, true);
}

function ensureAudio() {
  if (audio) return audio;
  const Ctx = typeof window !== "undefined" && (window.AudioContext || window.webkitAudioContext);
  if (!Ctx) return null;
  audio = new Ctx();
  // Many notes can start at once, so run everything through a compressor
  // that keeps the sum from clipping.
  const compressor = audio.createDynamicsCompressor();
  compressor.threshold.value = -18;
  compressor.ratio.value = 8;
  master = audio.createGain();
  master.gain.value = muted ? 0 : 0.6;
  master.connect(compressor);
  compressor.connect(audio.destination);
  return audio;
}

// The frequency (Hz) of the note a path at height avgY plays.
export function frequencyForY(avgY) {
  const steps = SCALES[scale];
  const degree = Math.round(-avgY / SCALE_STEP);
  const octave = Math.floor(degree / steps.length);
  const index = degree - octave * steps.length;
  let midi = 60 + key + octave * 12 + steps[index];
  midi = Math.max(28, Math.min(100, midi));
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Play the note for a path being drawn, with the current instrument.
export function playPath(avgY, seconds, volume) {
  playNote(frequencyForY(avgY), seconds, volume, instrument);
}

// Pluck a drawn line like a string.
export function pluckPath(avgY, volume) {
  playNote(frequencyForY(avgY), 1.6, volume, "pluck");
}

function playNote(freq, seconds, volume, kind) {
  if (muted) return;
  const ctx = ensureAudio();
  if (!ctx || ctx.state !== "running") return;
  volume = Math.max(0.03, Math.min(1, volume));
  if (kind === "pluck") {
    playPluck(ctx, freq, Math.max(seconds, 0.8), volume);
  } else {
    playOscillator(ctx, freq, Math.max(0.12, Math.min(seconds, 4)), volume, kind);
  }
}

// A plain waveform with a short attack and release, so notes don't click.
function playOscillator(ctx, freq, seconds, volume, type) {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  osc.type = ["sine", "square", "sawtooth", "triangle"].includes(type) ? type : "triangle";
  osc.frequency.value = freq;
  // Square and sawtooth waves are much louder to the ear, so turn them down.
  const level = volume * (type === "square" || type === "sawtooth" ? 0.12 : 0.3);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(level, now + 0.015);
  gain.gain.setValueAtTime(level, now + Math.max(0.02, seconds - 0.06));
  gain.gain.exponentialRampToValueAtTime(0.0001, now + seconds);
  osc.connect(gain);
  gain.connect(master);
  osc.start(now);
  osc.stop(now + seconds + 0.02);
}

// Karplus-Strong string synthesis: a burst of noise circulating through a
// delay line one period long, averaged each pass, decays like a plucked string.
const pluckCache = new Map();
function pluckBuffer(ctx, freq, seconds) {
  const cacheKey = Math.round(freq * 10) + ":" + seconds;
  if (pluckCache.has(cacheKey)) return pluckCache.get(cacheKey);
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * seconds);
  const period = Math.max(2, Math.round(rate / freq));
  const buffer = ctx.createBuffer(1, length, rate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    if (i < period) {
      data[i] = Math.random() * 2 - 1;
    } else {
      data[i] = 0.498 * (data[i - period] + data[i - period + 1]);
    }
  }
  if (pluckCache.size > 200) pluckCache.clear();
  pluckCache.set(cacheKey, buffer);
  return buffer;
}

function playPluck(ctx, freq, seconds, volume) {
  const source = ctx.createBufferSource();
  source.buffer = pluckBuffer(ctx, freq, Math.round(seconds * 10) / 10);
  const gain = ctx.createGain();
  gain.gain.value = volume * 0.5;
  source.connect(gain);
  gain.connect(master);
  source.start();
}
