import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/common/Breadcrumbs';
import BackButton from '../components/common/BackButton';
import { NAV_HEIGHT } from '../constants';
import { brands } from '../data/brands';
import { useDocumentHead } from '../hooks/useDocumentHead';
import styles from './BrandPage.module.css';

const STEP_MS = 1100;
const GAP_REM = 0.75;

function Shot({ shot, eager = false }) {
  return (
    <img
      src={shot.src}
      width={shot.width}
      height={shot.height}
      alt={shot.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}

// Pictures in a row are sized by their shape, so they share one height, and the
// row stops growing before the shortest of them would be stretched soft.
function rowWidth(images, stretch) {
  const ratios = images.reduce((sum, image) => sum + image.width / image.height, 0);
  const shortest = Math.min(...images.map((image) => image.height));
  return `calc(${Math.round(ratios * shortest * stretch)}px + ${(images.length - 1) * GAP_REM}rem)`;
}

// The page's one grid: what the section is on the left, the section on the right.
function Split({ title, children }) {
  return (
    <div className={styles.split}>
      <h3 className={styles.blockTitle}>{title}</h3>
      <div className={styles.splitBody}>{children}</div>
    </div>
  );
}

// How a mark is made: the frames play once when they scroll into view, and
// each step can be picked by hand. With reduced motion it rests on the result.
function Build({ build, paper }) {
  const { frames } = build;
  const [at, setAt] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? frames.length - 1 : 0
  );
  const [playing, setPlaying] = useState(false);
  const stage = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          setPlaying(true);
        }
      },
      { threshold: 0.6 }
    );
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setTimeout(() => {
      if (at < frames.length - 1) setAt(at + 1);
      else setPlaying(false);
    }, STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, at, frames.length]);

  // frames that share a picture are one element, so a turn can be animated
  const pictures = [...new Map(frames.map((frame) => [frame.src, frame])).values()];
  const current = frames[at];

  return (
    <div>
      <div ref={stage} className={styles.buildStage} style={{ background: build.paper ?? paper }}>
        {pictures.map((picture) => {
          const shown = picture.src === current.src;
          return (
            <img
              key={picture.src}
              src={picture.src}
              width={picture.width}
              height={picture.height}
              alt={shown ? current.alt : ''}
              data-shown={shown || undefined}
              style={{ transform: `rotate(${shown ? (current.turn ?? 0) : 0}deg)` }}
            />
          );
        })}
      </div>
      <ol className={styles.steps}>
        {frames.map((frame, i) => (
          <li key={frame.label}>
            <button
              type="button"
              aria-pressed={i === at}
              onClick={() => {
                // a step picked by hand is not to be played over
                started.current = true;
                setPlaying(false);
                setAt(i);
              }}
            >
              {frame.label}
            </button>
          </li>
        ))}
        <li>
          <button
            type="button"
            className={styles.replay}
            onClick={() => {
              setAt(0);
              setPlaying(true);
            }}
          >
            ↺ Play
          </button>
        </li>
      </ol>
    </div>
  );
}

// ==marked, as on the slides== and **bold**
function rich(text) {
  return text.split(/(==.+?==|\*\*.+?\*\*)/).map((part, i) => {
    if (part.startsWith('==')) return <mark key={i}>{part.slice(2, -2)}</mark>;
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    return part;
  });
}

function Swatches({ colours }) {
  return (
    <ul className={styles.swatches} aria-label="Colours">
      {colours.map((colour) => (
        <li key={colour}>
          <span style={{ background: colour }} />
          {colour.toUpperCase()}
        </li>
      ))}
    </ul>
  );
}

// What went into a mark, the way the slides show it: picture + picture = logo
function Clues({ block }) {
  const parts = [...block.items, block.result];
  return (
    <div>
      <h3 className={styles.blockTitle}>{block.title}</h3>
      <ol className={styles.clues}>
        {parts.map((part, i) => {
          const last = i === parts.length - 1;
          return (
            <Fragment key={part.image.src}>
              {i > 0 && (
                <li className={styles.sign} aria-hidden="true">
                  {last ? '=' : '+'}
                </li>
              )}
              <li className={styles.clue} data-result={last || undefined}>
                <figure>
                  <div
                    className={styles.clueTile}
                    data-cover={part.cover || undefined}
                    style={part.paper ? { background: part.paper } : undefined}
                  >
                    <Shot shot={part.image} />
                  </div>
                  <figcaption>{rich(part.text)}</figcaption>
                </figure>
              </li>
            </Fragment>
          );
        })}
      </ol>
    </div>
  );
}

function Story({ block, colours }) {
  const images = block.images ?? [];
  const hasWords = Boolean(block.text || block.points || block.quote || block.swatches);
  // one picture sits beside the words; several, or a wide one, go under them
  const beside = hasWords && images.length === 1 && !block.wide;
  return (
    <Split title={block.title}>
      <div className={styles.story} data-beside={beside || undefined}>
        {hasWords && (
          <div className={styles.words}>
            {block.text?.map((line) => (
              <p key={line}>{rich(line)}</p>
            ))}
            {block.points && (
              // points that open with a bold name read better as cards
              <ul className={styles.points} data-cards={block.points[0].startsWith('**') || undefined}>
                {block.points.map((point) => (
                  <li key={point}>{rich(point)}</li>
                ))}
              </ul>
            )}
            {block.quote && <blockquote className={styles.quote}>{block.quote}</blockquote>}
            {block.swatches && <Swatches colours={colours} />}
          </div>
        )}
        {images.length > 0 && (
          <div className={styles.media} style={{ maxWidth: rowWidth(images, 1.1) }}>
            {images.map((image) => {
              const ratio = image.width / image.height;
              return (
                <div
                  key={image.src}
                  data-tall={ratio < 0.85 || undefined}
                  style={{
                    flex: `${ratio} 1 ${(ratio * 8).toFixed(2)}rem`,
                    // one that wraps onto its own line is not blown up to fill it
                    maxWidth: Math.round(image.width * 1.25),
                  }}
                >
                  <Shot shot={image} />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Split>
  );
}

// the finished logo, on its own colour
function Stage({ block, direction }) {
  const shots = direction.stage ?? [direction.lockup ?? direction.mark];
  return (
    <Split title={block.title ?? 'The logo'}>
      {block.text?.map((line) => (
        <p key={line} className={styles.lead}>
          {rich(line)}
        </p>
      ))}
      <div className={styles.stage}>
        {shots.map((shot) => (
          <div key={shot.src} className={styles.panel} style={{ background: direction.paper }}>
            <Shot shot={shot} />
          </div>
        ))}
      </div>
    </Split>
  );
}

function Uses({ rows }) {
  return (
    <Split title="In use">
      <div className={styles.uses}>
        {rows.map((row) => (
          <ul key={row[0].src} className={styles.useRow} style={{ maxWidth: rowWidth(row, 1.25) }}>
            {row.map((use) => (
              <li key={use.src} style={{ flex: `${use.width / use.height} 1 0` }}>
                <figure>
                  <Shot shot={use} />
                  <figcaption>{use.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </Split>
  );
}

function Block({ block, direction }) {
  switch (block.type) {
    case 'clues':
      return <Clues block={block} />;
    case 'story':
      return <Story block={block} colours={direction?.colours} />;
    case 'stage':
      return <Stage block={block} direction={direction} />;
    case 'build':
      return (
        <Split title={direction.build.caption}>
          <Build build={direction.build} paper={direction.paper} />
        </Split>
      );
    case 'swatches':
      return (
        <Split title="Colours">
          <Swatches colours={direction.colours} />
        </Split>
      );
    case 'uses':
      return <Uses rows={direction.uses} />;
    default:
      return null;
  }
}

function Direction({ direction, number }) {
  const { id, name, picked, paper, ink, accent } = direction;
  return (
    <section
      id={id}
      className={styles.direction}
      aria-labelledby={`${id}-title`}
      style={{ '--paper': paper, '--ink': ink, '--accent': accent }}
    >
      <header className={styles.directionHead}>
        <p className={styles.number}>
          {String(number).padStart(2, '0')}
          {picked && <span className={styles.picked}>✓ Chosen by the client</span>}
        </p>
        <h2 id={`${id}-title`} className={styles.directionName}>
          {name}
        </h2>
        <p className={styles.idea}>{direction.idea}</p>
      </header>

      <div className={styles.blocks}>
        {direction.blocks.map((block, i) => (
          <Block key={block.title ?? `${block.type}-${i}`} block={block} direction={direction} />
        ))}
      </div>
    </section>
  );
}

// Once the overview has scrolled away, this keeps every direction one tap away
// and says which one is being read.
function JumpBar({ directions, overview }) {
  const [state, setState] = useState({ show: false, at: directions[0].id });
  const list = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const sections = directions.map((direction) => document.getElementById(direction.id));
      const bar = NAV_HEIGHT;
      const line = bar + 160;
      let at = directions[0].id;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) at = section.id;
      }
      const show =
        overview.current.getBoundingClientRect().bottom < bar &&
        sections[sections.length - 1].getBoundingClientRect().bottom > line;
      setState((was) => (was.show === show && was.at === at ? was : { show, at }));
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    queue();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [directions, overview]);

  // on a narrow screen the row scrolls, so keep the current one in sight
  useEffect(() => {
    const current = list.current.querySelector('[aria-current]');
    if (!current) return;
    list.current.scrollTo({ left: current.offsetLeft - (list.current.clientWidth - current.offsetWidth) / 2 });
  }, [state.at, state.show]);

  return (
    <nav className={styles.bar} data-show={state.show || undefined} aria-label="Jump to a direction">
      <ul ref={list} className="section-container">
        {directions.map((direction) => (
          <li key={direction.id}>
            <a href={`#${direction.id}`} aria-current={state.at === direction.id ? 'true' : undefined}>
              <span style={{ background: direction.accent }} aria-hidden="true" />
              {direction.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function BrandPage({ slug }) {
  const brand = brands[slug];
  useDocumentHead({ title: `${brand.name} branding`, description: brand.summary, path: `/work/${slug}` });

  const chosen = brand.directions.find((direction) => direction.picked);
  const overview = useRef(null);

  return (
    <article className={styles.page}>
      <div className="section-container">
        <div className={styles.topRow}>
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'All projects', href: '/work' },
              { label: brand.name },
            ]}
          />
          <BackButton fallbackTo="/work" label="Back to all projects" />
        </div>

        <header className={styles.header}>
          <div>
            <span className="kicker">{brand.name} · Brand identity</span>
            <h1 data-skin="page-title" className={styles.title}>
              {brand.title}
            </h1>
            <p className={styles.summary}>{brand.summary}</p>
          </div>
          <dl className={styles.facts}>
            {brand.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.href ? <a href={fact.href}>{fact.value}</a> : fact.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <figure className={styles.hero} style={{ background: brand.hero.paper }}>
          <Shot shot={brand.hero} eager />
        </figure>

        <nav ref={overview} className={styles.index} aria-label="The directions">
          <ul>
            {brand.directions.map((direction, i) => (
              <li key={direction.id}>
                <a href={`#${direction.id}`} data-picked={direction === chosen || undefined}>
                  {brand.icons ? (
                    <img src={`/work/brand/granitian/icon-${brand.icons[i]}.png`} alt="" width="184" height="185" />
                  ) : (
                    <span className={styles.indexMark}>
                      <img src={direction.mark.src} alt="" width={direction.mark.width} height={direction.mark.height} />
                    </span>
                  )}
                  <span>{direction.name}</span>
                  {direction === chosen && <span className={styles.indexPicked}>Chosen</span>}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <JumpBar directions={brand.directions} overview={overview} />

        <div className={styles.directions}>
          {brand.directions.map((direction, i) => (
            <Direction key={direction.id} direction={direction} number={i + 1} />
          ))}
        </div>

        {brand.after && (
          <div className={`${styles.blocks} ${styles.after}`} style={{ '--accent': brand.accent }}>
            {brand.after.map((block) => (
              <Block key={block.title} block={block} />
            ))}
          </div>
        )}

        <footer className={styles.closing}>
          <p>Every slide, sketch and test is in the full deck.</p>
          <div>
            <a className={styles.primary} data-skin="pill-primary" href={brand.deck} target="_blank" rel="noopener noreferrer">
              View the full presentation <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <Link className={styles.secondary} to={`/work/${brand.next.slug}`}>
              Next: {brand.next.name} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </footer>
      </div>
    </article>
  );
}
