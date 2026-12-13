// The v2 opening's clock. It begins inside the sunglasses, with the light
// streaming through the lenses, then the camera pulls back to the whole hero.
// The camera lives in the hero's own shader (so there is no curtain to hand
// over from); <Opening /> runs the words and the page around it. This is the
// one timeline both of them read.

export const OPENING_MS = 4800;
// when the headline, numbers and navbar start arriving
export const REVEAL_AT = 2950;

// the camera and the glass once the opening is over
export const AT_REST = { zoom: 1, dolly: 1, iris: 1, left: 1, right: 1, glow: 0, glass: 1 };

let wanted = false;
let startedAt = null;
let onStart = null;

export function prepareOpening(callback) {
  wanted = true;
  startedAt = null;
  onStart = callback;
}

export function cancelOpening() {
  wanted = false;
  startedAt = null;
  onStart = null;
}

export const isOpening = () => wanted;

// The hero calls this from its first animation frame.
export function startOpening(now) {
  if (!wanted || startedAt !== null) return;
  startedAt = now;
  onStart?.();
}

const span = (t, from, to) => Math.min(1, Math.max(0, (t - from) / (to - from)));
const easeOut = (k) => 1 - (1 - k) ** 3;
const easeInOut = (k) => (k < 0.5 ? 8 * k ** 4 : 1 - (-2 * k + 2) ** 4 / 2);

// The shader's settings at this moment, or null when there is no opening.
// `closeUp` is the zoom at which the two lenses fill most of the screen.
export function openingFrame(now, closeUp) {
  if (!wanted) return null;
  const t = startedAt === null ? 0 : now - startedAt;
  if (t >= OPENING_MS) return null;

  const pull = easeInOut(span(t, 1750, 3750));
  // the camera never quite stops: it drifts back a little before it pulls
  const drift = 1.1 - 0.1 * easeOut(span(t, 0, 1900));

  return {
    // interpolated as a power, so the pull feels like one steady speed
    zoom: (closeUp * drift) ** (1 - pull),
    dolly: pull,
    iris: easeInOut(span(t, 2050, 3700)),
    left: easeOut(span(t, 150, 750)),
    right: easeOut(span(t, 450, 1050)),
    glow: easeOut(span(t, 350, 1300)) * (1 - span(t, 2300, 3300)),
    // the ribbed glass condenses on to the portrait as it arrives
    glass: easeInOut(span(t, 2500, 3900)),
    intro: easeOut(span(t, 2100, 4200)),
  };
}
