// Site-wide interface sound: a tiny procedural synth that gives every
// interaction a short, quiet cue in one "glass and air" voice (crystal ticks,
// soft pulses, stereo sweeps). Nothing is a sample; everything is built
// from oscillators and filtered noise so it adds no bytes to the page.
//
// It is strictly opt-in. The opening screen's "red pill" turns it on; the
// navbar toggle changes it any time; the choice is remembered. Browsers won't
// let a page make noise before a user gesture, so after a reload the engine
// wakes up on the first click / key press.
//
// All cues are tuned to A minor pentatonic so whatever is playing stays in key
// with the intro score, and kept far below it in level (each voice peaks at
// 0.02-0.17 before the master compressor).

const STORAGE_KEY = 'sp-sound';

// state: 'unset' (never chosen: silent, the toggle invites a click), 'on', 'off'
let state = readStored();
const listeners = new Set();

let ctx = null;
let master = null;
let wetBus = null; // reverb + echo return
let ambient = null; // the quiet cues (hover, scroll ticks) share a bus so they can be ducked
let bus = null; // where the cue being scheduled right now sends its dry signal
let reverb = null;
let echo = null;
let noiseBuffer = null;
let bakedOut = null; // where pre-rendered cues enter the live chain
let bakedAmbient = null; // ...and the quiet ones, so they can be ducked too
let levelScale = 1; // multiplies every voice's peak while a cue is scheduled
let counting = true; // false while a cue is scheduled for offline rendering
let hiddenSuspend = false;
let activeVoices = 0;
let hoverStep = 0;
let hoverAt = 0;
const lastPlayed = {};

function readStored() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'on' || value === 'off' ? value : 'unset';
  } catch {
    return 'unset';
  }
}

function persist(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // storage unavailable (private mode): the choice just won't be remembered
  }
}

const midi = (note) => 440 * Math.pow(2, (note - 69) / 12);

// ── Store (for React's useSyncExternalStore) ──
export function subscribeSound(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
export const getSoundState = () => state;
export const isSoundEnabled = () => state === 'on';

function emit() {
  listeners.forEach((listener) => listener());
}

// ── Audio graph ──
// The same chain is built twice: once on the live context, and once on each
// offline context used to pre-render a cue (see "Pre-rendered cues" below), so
// a pre-rendered cue has exactly the level and character of a live one.
const impulseCache = new Map(); // sample rate -> reverb impulse
const noiseCache = new Map(); // sample rate -> white noise
let clipCurve = null;

function impulseFor(context) {
  const rate = context.sampleRate;
  if (!impulseCache.has(rate)) {
    const length = Math.floor(rate * 2.4);
    const impulse = context.createBuffer(2, length, rate);
    for (let c = 0; c < 2; c++) {
      const data = impulse.getChannelData(c);
      for (let i = 0; i < length; i++) {
        // fade the first ~12ms in: an impulse that starts at full level turns
        // every note attack into a sharp early reflection
        const onset = Math.min(1, i / (rate * 0.012));
        // averaged with the sample before it: takes the grit off the tail
        const white = Math.random() * 2 - 1;
        data[i] = (white + (data[i - 1] ?? 0)) * 0.5 * Math.pow(1 - i / length, 3.6) * onset;
      }
    }
    impulseCache.set(rate, impulse);
  }
  return impulseCache.get(rate);
}

function noiseFor(context) {
  const rate = context.sampleRate;
  if (!noiseCache.has(rate)) {
    const noise = context.createBuffer(1, rate, rate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < rate; i++) data[i] = Math.random() * 2 - 1;
    noiseCache.set(rate, noise);
  }
  return noiseCache.get(rate);
}

function createGraph(context) {
  const compressor = context.createDynamicsCompressor();
  compressor.threshold.value = -14;
  compressor.knee.value = 12;
  compressor.ratio.value = 6;
  compressor.attack.value = 0.003;
  compressor.release.value = 0.18;

  // a brick-wall ceiling after the compressor, so stacked cues can't clip
  const limiter = context.createDynamicsCompressor();
  limiter.threshold.value = -4;
  limiter.knee.value = 0;
  limiter.ratio.value = 20;
  limiter.attack.value = 0.001;
  limiter.release.value = 0.08;
  compressor.connect(limiter);

  // ...and a gentle tanh soft-clip as the last stage: whatever lands on the
  // same instant, the output can never exceed full scale. (The shaper sees
  // -1..1, so the signal is halved going in and the curve is tanh over -2..2:
  // transparent for small signals, rounding off only the peaks.)
  const entry = context.createGain(); // the clipper's input; pre-rendered cues join here
  entry.gain.value = 0.5;
  const clipper = context.createWaveShaper();
  if (!clipCurve) {
    clipCurve = new Float32Array(2048);
    for (let i = 0; i < clipCurve.length; i++) {
      clipCurve[i] = Math.tanh((i / (clipCurve.length - 1)) * 4 - 2);
    }
  }
  clipper.curve = clipCurve;
  clipper.oversample = '2x';
  limiter.connect(entry);
  entry.connect(clipper);
  clipper.connect(context.destination);

  const masterGain = context.createGain();
  masterGain.gain.value = 4.5; // cue peaks below are written small; this sets the level
  masterGain.connect(compressor);

  const ambientGain = context.createGain();
  ambientGain.connect(masterGain);

  // a wide, airy room
  const wet = context.createGain();
  wet.gain.value = 0.7;
  wet.connect(compressor);

  const room = context.createConvolver();
  room.buffer = impulseFor(context);
  room.connect(wet);

  // a ping-pong echo: each repeat crosses to the other ear
  const echoIn = context.createGain();
  const left = context.createDelay(1);
  const right = context.createDelay(1);
  left.delayTime.value = 0.18;
  right.delayTime.value = 0.18;
  const damp = context.createBiquadFilter();
  damp.type = 'lowpass';
  damp.frequency.value = 3400;
  const feedback = context.createGain();
  feedback.gain.value = 0.36;
  echoIn.connect(left);
  left.connect(damp);
  damp.connect(right);
  right.connect(feedback);
  feedback.connect(left);
  [
    [damp, -0.7],
    [right, 0.7],
  ].forEach(([tap, side]) => {
    if (!context.createStereoPanner) {
      tap.connect(wet);
      return;
    }
    const panner = context.createStereoPanner();
    panner.pan.value = side;
    tap.connect(panner);
    panner.connect(wet);
  });

  return {
    master: masterGain,
    ambient: ambientGain,
    wetBus: wet,
    reverb: room,
    echo: echoIn,
    noise: noiseFor(context),
    entry,
  };
}

function buildGraph() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return false;

  ctx = new AudioContextClass({ latencyHint: 'interactive' });
  const graph = createGraph(ctx);
  master = graph.master;
  ambient = graph.ambient;
  wetBus = graph.wetBus;
  reverb = graph.reverb;
  echo = graph.echo;
  noiseBuffer = graph.noise;
  bus = master;

  // the entrance for pre-rendered cues: they skip the compressors (already
  // applied when rendered) and join just before the soft clip
  bakedOut = ctx.createGain();
  bakedOut.connect(graph.entry);
  bakedAmbient = ctx.createGain();
  bakedAmbient.connect(bakedOut);

  return true;
}

// iOS keeps audio locked until something has been played inside a touch
// gesture: a one-sample silent buffer is enough to open it for good.
function openOutput() {
  try {
    const source = ctx.createBufferSource();
    source.buffer = ctx.createBuffer(1, 1, ctx.sampleRate);
    source.connect(ctx.destination);
    source.start(0);
  } catch {
    // not worth failing over
  }
}

function ensureContext() {
  if (!ctx) {
    if (!buildGraph()) return null;
    openOutput();
  }
  // 'interrupted' is iOS's word for "something else took the audio"
  if (ctx.state !== 'running' && !hiddenSuspend) ctx.resume().catch(() => {});
  return ctx;
}

// Call from a user gesture (the global listener in <SoundFX /> does): it
// creates / wakes the audio context if the visitor has sound switched on.
export function unlockSound() {
  if (state !== 'on') return;
  ensureContext();
  warmUpSound();
}

if (typeof document !== 'undefined') {
  // No point burning CPU (or making noise) in a background tab.
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) {
      hiddenSuspend = true;
      ctx.suspend().catch(() => {});
    } else {
      hiddenSuspend = false;
      if (state === 'on') ctx.resume().catch(() => {});
    }
  });
}

// ── Voices ──
function connectOut(node, { pan = 0, panEnd = pan, t, dur, wet = 0, echoSend = 0 }) {
  let tail = node;
  if (ctx.createStereoPanner && (pan || panEnd)) {
    const panner = ctx.createStereoPanner();
    panner.pan.setValueAtTime(pan, t);
    panner.pan.linearRampToValueAtTime(panEnd, t + dur);
    tail.connect(panner);
    tail = panner;
  }
  tail.connect(bus);
  if (wet > 0) {
    const send = ctx.createGain();
    send.gain.value = wet;
    tail.connect(send);
    send.connect(reverb);
  }
  if (echoSend > 0) {
    const send = ctx.createGain();
    send.gain.value = echoSend;
    tail.connect(send);
    send.connect(echo);
  }
}

function envelope(param, t, dur, peak, attack) {
  // A fresh GainNode sits at 1 until its first scheduled event; without this,
  // the first few samples of every voice leak through as a click.
  param.value = 0.0001;
  param.setValueAtTime(0.0001, t);
  param.exponentialRampToValueAtTime(Math.max(0.0002, peak * levelScale), t + attack);
  param.exponentialRampToValueAtTime(0.0001, t + dur);
}

function track(source, stopAt, t) {
  source.stop(stopAt);
  // offline renders aren't "live voices": they must not count toward the cap
  if (counting) {
    activeVoices += 1;
    source.onended = () => {
      activeVoices -= 1;
    };
  }
  return t;
}

// A pitched voice: oscillator → (filter) → envelope → out.
function tone({
  type = 'sine',
  f0,
  f1 = f0,
  t = 0,
  dur = 0.1,
  peak = 0.05,
  attack = 0.002,
  filter,
  detune = 0,
  ...routing
}) {
  const start = ctx.currentTime + t;
  const osc = ctx.createOscillator();
  osc.type = type;
  osc.detune.value = detune;
  osc.frequency.setValueAtTime(f0, start);
  if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(f1, start + dur);

  const gain = ctx.createGain();
  envelope(gain.gain, start, dur, peak, attack);

  let head = osc;
  if (filter) {
    const biquad = ctx.createBiquadFilter();
    biquad.type = filter.type ?? 'lowpass';
    biquad.Q.value = filter.q ?? 0.7;
    biquad.frequency.setValueAtTime(filter.f0, start);
    if (filter.f1) biquad.frequency.exponentialRampToValueAtTime(filter.f1, start + dur);
    head.connect(biquad);
    head = biquad;
  }
  head.connect(gain);
  connectOut(gain, { ...routing, t: start, dur });

  osc.start(start);
  track(osc, start + dur + 0.05, start);
}

// Filtered noise: a click, a whoosh or a breath.
function hiss({
  type = 'bandpass',
  f0,
  f1 = f0,
  q = 1,
  t = 0,
  dur = 0.1,
  peak = 0.05,
  attack = 0.004,
  ...routing
}) {
  const start = ctx.currentTime + t;
  const source = ctx.createBufferSource();
  source.buffer = noiseBuffer;
  source.loop = true;

  const biquad = ctx.createBiquadFilter();
  biquad.type = type;
  biquad.Q.value = q;
  biquad.frequency.setValueAtTime(f0, start);
  if (f1 !== f0) biquad.frequency.exponentialRampToValueAtTime(f1, start + dur);

  const gain = ctx.createGain();
  envelope(gain.gain, start, dur, peak, attack);

  source.connect(biquad);
  biquad.connect(gain);
  connectOut(gain, { ...routing, t: start, dur });

  source.start(start, Math.random() * 0.5);
  track(source, start + dur + 0.05, start);
}

// ── The palette: glass and air ──
// Futuristic here means clean: crystal tones, air moving across the stereo
// field and a soft low pulse under the confirms. No buzz and no square waves.

// A glass strike: a sine with two quiet, inharmonic overtones that die sooner,
// so it rings like crystal instead of beeping.
function glass({ f, dur = 0.3, peak = 0.06, attack = 0.004, wet = 0.35, ...routing }) {
  const strike = { ...routing, attack, wet };
  tone({ ...strike, f0: f, dur, peak });
  tone({ ...strike, f0: f * 2.756, dur: dur * 0.45, peak: peak * 0.2 });
  tone({ ...strike, f0: f * 5.404, dur: dur * 0.2, peak: peak * 0.07 });
}

// Two sines a few cents apart, one in each ear: a note that slowly beats.
function shimmer({ f, spread = 0.6, wet = 0.6, ...voice }) {
  tone({ ...voice, f0: f, detune: -7, pan: -spread, wet });
  tone({ ...voice, f0: f, detune: 7, pan: spread, wet });
}

// Band-passed noise sweeping in pitch, and from one side to the other.
function air({ dur, q = 0.9, attack = dur * 0.45, wet = 0.35, ...voice }) {
  hiss({ ...voice, dur, q, attack, wet });
}

// ── The cues ──
// Pitch pools, A minor pentatonic. Blue (design) sits high, red (development)
// lower and warmer; unlabelled things sit between.
const POOLS = {
  blue: [81, 84, 86, 88, 91, 93, 96, 98],
  red: [64, 67, 69, 72, 74, 76, 79, 81],
  neutral: [76, 79, 81, 84, 86, 88, 91, 93],
};

const CUES = {
  // A small crystal tick. `idx` picks the note from the persona's pool
  // (playSound walks it up and down as the pointer sweeps across items); the
  // pan follows the pointer.
  hover({ tone: persona, pan = 0, idx = 0 }) {
    const pool = POOLS[persona] ?? POOLS.neutral;
    glass({ f: midi(pool[idx % pool.length]), dur: 0.17, peak: 0.11, pan, wet: 0.3 });
    hiss({ type: 'highpass', f0: 9000, dur: 0.016, peak: 0.012, attack: 0.003, pan });
  },

  // a confirm: a soft pulse under two rising glass notes
  click() {
    tone({ f0: 170, f1: 58, dur: 0.12, peak: 0.11, attack: 0.005 });
    glass({ f: midi(93), dur: 0.14, peak: 0.06 });
    glass({ f: midi(100), t: 0.045, dur: 0.22, peak: 0.042, echoSend: 0.25 });
  },

  // a new page: a warp of air from left to right over a low swell, opening
  // into a wide chord
  page() {
    air({ f0: 220, f1: 5200, dur: 0.85, peak: 0.042, pan: -0.8, panEnd: 0.8 });
    tone({ f0: 55, f1: 110, dur: 0.8, peak: 0.075, attack: 0.28 });
    [69, 76, 83].forEach((note, i) =>
      shimmer({ f: midi(note), t: 0.18 + i * 0.07, dur: 1, peak: 0.018, attack: 0.09 })
    );
    glass({ f: midi(93), t: 0.42, dur: 0.6, peak: 0.028, echoSend: 0.45 });
  },

  // the hamburger menu: three glass notes stepping across, up or down
  menuOpen() {
    air({ f0: 500, f1: 4000, dur: 0.3, peak: 0.022, pan: -0.5, panEnd: 0.5 });
    [81, 88, 93].forEach((note, i) =>
      glass({ f: midi(note), t: i * 0.05, dur: 0.3, peak: 0.046, pan: (i - 1) * 0.5, echoSend: 0.2 })
    );
  },
  menuClose() {
    air({ f0: 3600, f1: 450, dur: 0.26, peak: 0.02, pan: 0.5, panEnd: -0.5 });
    [93, 88, 81].forEach((note, i) =>
      glass({ f: midi(note), t: i * 0.045, dur: 0.22, peak: 0.038, pan: (1 - i) * 0.5 })
    );
  },

  // a hologram unfolding / folding away (lightbox)
  open() {
    air({ f0: 300, f1: 4200, dur: 0.5, peak: 0.036, pan: -0.4, panEnd: 0.4 });
    tone({ f0: 220, f1: 440, dur: 0.45, peak: 0.042, attack: 0.12, wet: 0.35 });
    [69, 76, 83].forEach((note) =>
      shimmer({ f: midi(note), t: 0.08, dur: 0.8, peak: 0.014, attack: 0.16 })
    );
    glass({ f: midi(95), t: 0.26, dur: 0.5, peak: 0.032, echoSend: 0.35 });
  },
  close() {
    air({ f0: 4200, f1: 300, dur: 0.4, peak: 0.03, attack: 0.06 });
    tone({ f0: 660, f1: 165, dur: 0.34, peak: 0.045, attack: 0.012, wet: 0.4 });
    tone({ f0: 110, f1: 50, t: 0.16, dur: 0.18, peak: 0.055, attack: 0.008 });
  },

  // going back
  back() {
    tone({ f0: 120, f1: 55, dur: 0.11, peak: 0.09, attack: 0.004 });
    glass({ f: midi(88), dur: 0.14, peak: 0.048 });
    glass({ f: midi(81), t: 0.06, dur: 0.24, peak: 0.048 });
  },

  // a pressed/unpressed control (the filter chips)
  toggle() {
    glass({ f: midi(93), dur: 0.07, peak: 0.046, wet: 0.2 });
    glass({ f: midi(100), t: 0.055, dur: 0.12, peak: 0.038, wet: 0.25 });
  },

  // the hero pills: a thin beam of air, rising for blue and falling for red
  scan({ tone: persona }) {
    const blue = persona === 'blue';
    const side = blue ? -0.35 : 0.35;
    air({
      f0: blue ? 900 : 3800,
      f1: blue ? 4800 : 700,
      q: 5,
      dur: 0.45,
      peak: 0.055,
      pan: side,
      panEnd: -side,
    });
    shimmer({ f: midi(blue ? 88 : 64), dur: 0.5, peak: 0.02, attack: 0.1, spread: 0.4 });
  },

  // sound switched on / off from the toggle: the system powering up and down
  on() {
    tone({ f0: 41, f1: 82, dur: 0.9, peak: 0.095, attack: 0.2 });
    air({ f0: 200, f1: 6000, dur: 0.8, peak: 0.03, pan: -0.6, panEnd: 0.6 });
    shimmer({ f: midi(57), t: 0.12, dur: 1.2, peak: 0.02, attack: 0.3 });
    [69, 76, 81, 83, 88].forEach((note, i) =>
      glass({
        f: midi(note),
        t: 0.12 + i * 0.075,
        dur: 0.6,
        peak: 0.036,
        pan: (i - 2) * 0.3,
        echoSend: 0.3,
      })
    );
  },
  off() {
    air({ f0: 3000, f1: 200, dur: 0.5, peak: 0.022, attack: 0.08 });
    [88, 83, 76, 69].forEach((note, i) =>
      glass({ f: midi(note), t: i * 0.07, dur: 0.3, peak: 0.032, pan: (1.5 - i) * 0.3 })
    );
    tone({ f0: 220, f1: 36, t: 0.1, dur: 0.55, peak: 0.06, attack: 0.02 });
  },
};

// ── The director ──
// Several cues firing at once is what makes interface sound annoying, so
// nothing plays without the director's say-so. Cues come in three kinds:
//   ambient     hover and the hero read-out scans: the quiet texture. Dropped
//               whenever something bigger is sounding, and ducked if already on.
//   feedback    a direct answer to the visitor's action (click, menu, lightbox,
//               toggles). Always plays, and quiets the ambient layer.
//   transition  a new page. Same as feedback, but longer.
// Nothing sounds on its own as the page scrolls.
const KIND = { hover: 'ambient', scan: 'ambient', page: 'transition' };

// How long each cue keeps the ambient layer quiet after it starts (ms).
const QUIET = {
  page: 1100,
  open: 600,
  close: 500,
  menuOpen: 500,
  menuClose: 400,
  click: 300,
  back: 300,
  toggle: 250,
  on: 800,
  off: 700,
};

// Minimum gap between two plays of the same cue, in ms.
const MIN_GAP = { hover: 150, scan: 400, click: 60, page: 400 };
const MAX_VOICES = 48; // a runaway guard only: the biggest cue uses ~20
const HOVER_BURST = { window: 1600, max: 3 }; // at most 3 hover pings per 1.6s

let quietUntil = 0;
let hoverTimes = [];

// Pull the ambient layer down under a bigger cue, and bring it back after.
function duck(holdMs) {
  if (!ctx) return;
  const now = ctx.currentTime;
  for (const layer of [ambient, bakedAmbient]) {
    if (!layer) continue;
    layer.gain.cancelScheduledValues(now);
    layer.gain.setTargetAtTime(0.12, now, 0.02);
    layer.gain.setTargetAtTime(1, now + holdMs / 1000, 0.2);
  }
}

// ── Pre-rendered cues ──
// Synthesising a cue live means building 5 to 20 audio nodes the instant you
// hover or tap, plus a reverb and an echo running on the audio thread. On a
// phone that is what makes sound hesitate (the cue arrives late) and crackle.
// So each cue is rendered once, offline, into a buffer, and playing it is a
// single buffer source. A cue that isn't rendered yet simply plays live as
// before, so nothing is ever missing, only slower.
const BAKE_RATE = 32000;
const baked = new Map(); // key -> AudioBuffer

function bakeKey(name, o = {}) {
  switch (name) {
    case 'hover':
      return `hover:${o.tone ?? 'neutral'}:${o.idx ?? 0}`;
    case 'scan':
      return `scan:${o.tone ?? 'neutral'}`;
    default:
      return name;
  }
}

// Schedule one cue on a fresh offline context (with the same graph as the
// live one) and render it. The cue functions are synchronous, so swapping the
// module's graph variables around the call is safe.
function renderCue(name, options, seconds, channels) {
  const offline = new OfflineAudioContext(channels, Math.ceil(seconds * BAKE_RATE), BAKE_RATE);
  const graph = createGraph(offline);
  const saved = { ctx, master, ambient, wetBus, reverb, echo, noiseBuffer, bus, counting, levelScale };
  ctx = offline;
  master = graph.master;
  ambient = graph.ambient;
  wetBus = graph.wetBus;
  reverb = graph.reverb;
  echo = graph.echo;
  noiseBuffer = graph.noise;
  bus = graph.master;
  counting = false;
  levelScale = 1;
  try {
    CUES[name](options);
  } finally {
    ({ ctx, master, ambient, wetBus, reverb, echo, noiseBuffer, bus, counting, levelScale } = saved);
  }
  return offline.startRendering().then(fadeTail);
}

// The echo and the room can still be ringing where the buffer ends.
function fadeTail(buffer) {
  const length = Math.min(buffer.length, Math.floor(BAKE_RATE * 0.12));
  for (let c = 0; c < buffer.numberOfChannels; c++) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < length; i++) data[data.length - 1 - i] *= i / length;
  }
  return buffer;
}

// What to pre-render, most-used first: [cue, options, seconds, channels].
// Cues that sweep across the stereo field are stereo; the rest are mono
// (hover gets its left/right position from a panner at play time).
function bakeJobs(touch) {
  const jobs = [
    ['click', {}, 1.3, 2],
    ['page', {}, 2.6, 2],
    ['menuOpen', {}, 1.6, 2],
    ['menuClose', {}, 1.2, 2],
    ['toggle', {}, 0.8, 1],
    ['open', {}, 2.2, 2],
    ['close', {}, 1.5, 1],
    ['back', {}, 1.0, 1],
  ];
  jobs.push(['on', {}, 2.6, 2], ['off', {}, 1.8, 2]);
  // a touch screen has no hover: don't spend memory on those
  if (!touch) {
    for (const tone of ['neutral', 'blue', 'red']) {
      for (let idx = 0; idx < 8; idx++) jobs.push(['hover', { tone, idx }, 1.0, 1]);
    }
    jobs.push(['scan', { tone: 'blue' }, 1.4, 2], ['scan', { tone: 'red' }, 1.4, 2]);
  }
  return jobs;
}

const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let warming = false;

// Renders the cues in the background, one at a time. Starts once the opening
// sequence is over, so it never competes with it.
export function warmUpSound() {
  if (warming || state !== 'on' || typeof OfflineAudioContext === 'undefined') return;
  warming = true;
  (async () => {
    const touch = window.matchMedia('(pointer: coarse)').matches;
    const root = document.documentElement;
    while (root.classList.contains('intro-playing') || root.classList.contains('intro-reveal')) {
      await pause(400);
    }
    await pause(900);
    for (const [name, options, seconds, channels] of bakeJobs(touch)) {
      if (state !== 'on') break;
      const key = bakeKey(name, options);
      if (baked.has(key)) continue;
      // a short, fixed breather between renders. (requestIdleCallback would
      // wait for the animated page to go quiet, which it rarely does; each
      // job costs the main thread only a few ms, the rendering is off-thread.)
      await pause(25);
      try {
        baked.set(key, await renderCue(name, options, seconds, channels));
      } catch {
        // a cue that fails to render just keeps playing live
      }
    }
  })().finally(() => {
    warming = false;
  });
}

// Play a pre-rendered cue: one buffer source (plus a gain and a panner only
// when this play needs them). Returns false if it isn't rendered yet.
function playBaked(name, options, level, kind) {
  const buffer = baked.get(bakeKey(name, options));
  if (!buffer || !bakedOut) return false;
  try {
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    // a hair of pitch variation, so the same note never sounds machine-identical
    if (name === 'hover') source.playbackRate.value = 1 + (Math.random() - 0.5) * 0.05;
    let tail = source;
    if (level !== 1) {
      const gain = ctx.createGain();
      gain.gain.value = level;
      tail.connect(gain);
      tail = gain;
    }
    if (options.pan && buffer.numberOfChannels === 1 && ctx.createStereoPanner) {
      const panner = ctx.createStereoPanner();
      panner.pan.value = options.pan;
      tail.connect(panner);
      tail = panner;
    }
    tail.connect(kind === 'ambient' ? bakedAmbient : bakedOut);
    source.start();
    return true;
  } catch {
    return false;
  }
}

// Walks the pentatonic pool up and down as the pointer sweeps across items
// (it restarts after a pause), and softens each hover in a quick streak so a
// long sweep doesn't pile up.
let hoverStreak = 0;
function nextHover(tone, at) {
  hoverStep = at - hoverAt > 1100 ? 0 : hoverStep + 1;
  hoverStreak = at - hoverAt > 1400 ? 0 : hoverStreak + 1;
  hoverAt = at;
  const pool = POOLS[tone] ?? POOLS.neutral;
  const cycle = pool.length * 2 - 2;
  const k = hoverStep % cycle;
  return { idx: k < pool.length ? k : cycle - k, level: Math.max(0.4, 1 - hoverStreak * 0.2) };
}

export function playSound(name, options = {}) {
  if (state !== 'on' && !options.force) return;
  const cue = CUES[name];
  if (!cue) return;

  const now = performance.now();
  if (now - (lastPlayed[name] ?? -Infinity) < (MIN_GAP[name] ?? 40)) return;

  const kind = KIND[name] ?? 'feedback';
  if (kind === 'ambient' && now < quietUntil) return;
  if (name === 'hover') {
    hoverTimes = hoverTimes.filter((at) => now - at < HOVER_BURST.window);
    // sweeping across a row of items shouldn't machine-gun
    if (hoverTimes.length >= HOVER_BURST.max) return;
  }

  const context = ensureContext();
  if (!context || activeVoices > MAX_VOICES) return;

  const run = () => {
    const at = performance.now();
    lastPlayed[name] = at;
    if (name === 'hover') hoverTimes.push(at);
    if (kind !== 'ambient') {
      const hold = QUIET[name] ?? 300;
      quietUntil = Math.max(quietUntil, at + hold);
      duck(hold);
    }

    let cueOptions = options;
    let level = 1;
    if (name === 'hover') {
      const pick = nextHover(options.tone, at);
      cueOptions = { ...options, idx: pick.idx };
      level = pick.level;
    }

    if (playBaked(name, cueOptions, level, kind)) return;

    // not rendered yet: synthesise it live
    bus = kind === 'ambient' ? ambient : master;
    levelScale = level;
    try {
      cue(cueOptions);
    } catch {
      // audio is decoration: never let it break an interaction
    }
    bus = master;
    levelScale = 1;
  };

  if (context.state === 'running') {
    run();
  } else if (!hiddenSuspend) {
    // Just switched on, or just woken by a gesture: the context is still
    // resuming. Play the cue once it is, but not if that takes a while (a
    // hover from before the visitor's first click shouldn't play late).
    context
      .resume()
      .then(() => {
        if (context.state === 'running' && performance.now() - now < 250) run();
      })
      .catch(() => {});
  }
}

// The one place the preference changes. `announce: false` is for the opening
// screen, which already has its own score playing.
export function setSoundEnabled(on, { announce = true } = {}) {
  const next = on ? 'on' : 'off';
  if (next === state) return;

  if (on) {
    state = 'on';
    persist('on');
    // During the opening sequence (announce: false) the audio graph isn't
    // built yet: the intro has its own sound and the site's engine is created
    // on the first gesture after it, so nothing extra is set up at that moment.
    if (announce) ensureContext();
    emit();
    warmUpSound();
    if (announce) playSound('on');
  } else {
    if (announce) playSound('off');
    state = 'off';
    persist('off');
    emit();
    // let the switch-off cue ring out, then stop the audio thread
    setTimeout(() => {
      if (state !== 'on' && ctx && ctx.state === 'running') ctx.suspend().catch(() => {});
    }, 900);
  }
}
