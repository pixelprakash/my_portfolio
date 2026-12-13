import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { cancelOpening, OPENING_MS, prepareOpening, REVEAL_AT } from './openingClock';
import styles from './Opening.module.css';

// If the hero's picture never starts (no WebGL, image failed), stop waiting.
const GIVE_UP_MS = 3000;

// The name, set one letter at a time. Words stay whole when the line wraps.
function Lettered({ text }) {
  const words = text.split(' ');
  const before = (w) => words.slice(0, w).join('').length;

  return words.map((word, w) => (
    <span key={w} className={styles.word}>
      {[...word].map((letter, i) => (
        <span key={i} className={styles.letter} style={{ '--i': before(w) + i }}>
          {letter}
        </span>
      ))}
    </span>
  ));
}

// The words and the page around the v2 opening. The pictures are the hero's
// own shader, seen through this transparent layer (see openingClock.js).
export default function Opening({ onDone }) {
  const [playing, setPlaying] = useState(false);
  const done = useRef(false);

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    cancelOpening();
    onDone();
  }, [onDone]);

  // a layout effect, so the page is held back before its first paint
  useLayoutEffect(() => {
    const html = document.documentElement;
    const overflow = document.body.style.overflow;
    const timers = [];

    done.current = false;
    html.classList.add('opening');
    document.body.style.overflow = 'hidden';
    window.scrollTo({ top: 0, behavior: 'instant' });

    const giveUp = setTimeout(finish, GIVE_UP_MS);
    prepareOpening(() => {
      clearTimeout(giveUp);
      setPlaying(true);
      timers.push(setTimeout(() => html.classList.add('opening-reveal'), REVEAL_AT));
      timers.push(setTimeout(finish, OPENING_MS));
    });

    return () => {
      clearTimeout(giveUp);
      timers.forEach(clearTimeout);
      cancelOpening();
      html.classList.remove('opening', 'opening-reveal');
      document.body.style.overflow = overflow;
    };
  }, [finish]);

  // Escape skips; so does Tab then Enter, the button being all there is to reach
  useEffect(() => {
    const onKeyDown = (event) => event.key === 'Escape' && finish();
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [finish]);

  return (
    // a click anywhere skips; the button is there for keyboards
    <div
      className={`${styles.root} ${playing ? styles.playing : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Opening animation"
      data-sound-mute
      onClick={finish}
    >
      {playing && (
        <p className={styles.name} aria-hidden="true">
          <Lettered text={siteConfig.name} />
        </p>
      )}
      <button type="button" className={styles.skip}>
        Skip
      </button>
    </div>
  );
}
