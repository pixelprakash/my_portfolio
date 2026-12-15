// Which visual design is on screen: v2 (the live site) or v1 (the earlier one).
//
// Everyone gets what is set under "WHAT VISITORS SEE" below. v1 and v2's first
// hero are switched off but kept whole: to bring one back, swap which line is
// commented out there. Nothing else needs to change.
//
// With ALLOW_SWITCHING on, a link carrying ?preview=v1 (or v2) and ?hero=1 (or 2)
// shows that design to one browser, with a floating switch; ?preview=off leaves.
// Such a link is unadvertised, not protected: anyone who has it can use it.
//
// v2 is a layer on top of v1: a stylesheet scoped to html[data-ui='v2'] plus
// its own hero, both downloaded before the first render.
import { useSyncExternalStore } from 'react';

// ─── WHAT VISITORS SEE ──────────────────────────────────────────────
const SITE_VERSION = 'v2';
// const SITE_VERSION = 'v1'; // the earlier design, with its opening sequence

const SITE_HERO = '2'; // "choose your pill"
// const SITE_HERO = '1'; // the light-and-glass portrait (v2 only)

const ALLOW_SWITCHING = false;
// const ALLOW_SWITCHING = true; // preview links and the floating switch
// ────────────────────────────────────────────────────────────────────

const KEY = 'sp-ui-preview';
const HERO_KEY = 'sp-ui-hero';
const VERSIONS = ['v1', 'v2'];
const HEROES = ['1', '2'];
const HERO_FILES = {
  1: () => import('../v2/HeroV2'),
  2: () => import('../v2/HeroPills'),
};
const V2_FONTS =
  'https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=Instrument+Serif:ital@0;1&display=swap';

let preview = null; // null = not previewing (every normal visitor)
let hero = SITE_HERO;
let v2Failed = false; // v2's files didn't arrive: fall back to v1
let latestHeroRequest = 0;
let latestRequest = 0;
let v2Assets = null;
// Resolves once the v2 typefaces are in (or a moment's patience runs out), so
// the hero doesn't start in a fallback face and then jump when the real one lands.
let v2FontsReady = Promise.resolve();
export const waitForV2Fonts = () => v2FontsReady;
const listeners = new Set();

function read(key, allowed) {
  try {
    const stored = window.localStorage.getItem(key);
    return allowed.includes(stored) ? stored : null;
  } catch {
    return null;
  }
}

function save(key, value) {
  try {
    if (value) window.localStorage.setItem(key, value);
    else window.localStorage.removeItem(key);
  } catch {
    // storage blocked: the choice lasts until the page is reloaded
  }
}

function loadV2() {
  if (!v2Assets) {
    const fonts = document.createElement('link');
    fonts.rel = 'stylesheet';
    fonts.href = V2_FONTS;
    const arrived = new Promise((resolve) => {
      fonts.addEventListener('load', resolve, { once: true });
      fonts.addEventListener('error', resolve, { once: true });
    });
    document.head.appendChild(fonts);
    const loaded = arrived.then(() =>
      Promise.all([
        document.fonts.load('1em "Instrument Serif"'),
        document.fonts.load('italic 1em "Instrument Serif"'),
        document.fonts.load('1em "Instrument Sans"'),
      ])
    );
    v2FontsReady = Promise.race([
      loaded.catch(() => {}),
      new Promise((resolve) => setTimeout(resolve, 1800)),
    ]);

    v2Assets = Promise.all([import('../v2/theme.css'), HERO_FILES[hero]()]).catch((error) => {
      v2Assets = null; // let a later attempt try again
      throw error;
    });
  }
  return v2Assets;
}

function paint(version) {
  if (version === 'v2') document.documentElement.dataset.ui = 'v2';
  else delete document.documentElement.dataset.ui;
}

function commit(next) {
  preview = next;
  v2Failed = false;
  save(KEY, next);
  paint(next ?? SITE_VERSION);
  notifyAll();
}

function notifyAll() {
  listeners.forEach((notify) => notify());
}

// Switches v2's hero between option '1' and option '2'.
export async function setHeroOption(next) {
  const request = ++latestHeroRequest;
  try {
    await HERO_FILES[next](); // fetched first, so the swap has no blank gap
  } catch {
    return;
  }
  if (request !== latestHeroRequest) return;
  hero = next;
  save(HERO_KEY, next);
  notifyAll();
}

// Switches version, or leaves the preview (back to SITE_VERSION) with null.
export async function setUiPreview(next) {
  const request = ++latestRequest;
  if ((next ?? SITE_VERSION) === 'v2') {
    try {
      await loadV2();
    } catch {
      return; // the files didn't arrive: stay on what is showing
    }
  }
  if (request === latestRequest) commit(next);
}

// A visitor's own choice, from this browser's memory or from the link.
function readChoice() {
  preview = read(KEY, VERSIONS);
  hero = read(HERO_KEY, HEROES) ?? SITE_HERO;

  const url = new URL(window.location.href);
  const asked = url.searchParams.get('preview');
  const askedHero = url.searchParams.get('hero');
  if (HEROES.includes(askedHero)) {
    hero = askedHero;
    save(HERO_KEY, hero);
  }
  if (asked !== null) {
    if (VERSIONS.includes(asked)) preview = asked;
    else if (asked === 'off') preview = null;
    save(KEY, preview);
  }
  if (asked !== null || askedHero !== null) {
    // taken out of the address bar, or a reload would undo the switch
    url.searchParams.delete('preview');
    url.searchParams.delete('hero');
    window.history.replaceState(window.history.state, '', url);
  }
}

// Runs once, before the first render, so v2 never flashes v1.
export async function initUiVersion() {
  // while switching is off, choices saved by earlier previews are ignored
  if (ALLOW_SWITCHING) readChoice();

  if (getUiVersion() !== 'v2') return;
  try {
    await loadV2();
    paint('v2');
  } catch {
    v2Failed = true;
  }
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const getPreview = () => preview;

export const getUiVersion = () => (v2Failed ? 'v1' : (preview ?? SITE_VERSION));

export function useUiPreview() {
  return useSyncExternalStore(subscribe, getPreview);
}

export function useUiVersion() {
  return useSyncExternalStore(subscribe, getUiVersion);
}

const getHero = () => hero;

export function useHeroOption() {
  return useSyncExternalStore(subscribe, getHero);
}
