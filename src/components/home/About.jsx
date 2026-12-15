import { Link } from 'react-router-dom';
import { about } from '../../data/about';
import { siteConfig } from '../../data/siteConfig';
import Reveal from '../common/Reveal';
import styles from './About.module.css';

// Set like a page from a portfolio book: one big sentence, then the record.
export default function About() {
  const { design, development } = siteConfig.experience;

  const record = [
    { term: 'Now', detail: `${design.now.role} at ${design.now.at}` },
    { term: 'Design', detail: `${design.years} years of professional experience`, note: about.tools.design.join(', ') },
    {
      term: 'Development',
      detail: `${development.years} years of computer science study and hands-on work`,
      note: about.tools.development.join(', '),
    },
  ];

  return (
    <section id="about" className={styles.section} aria-labelledby="about-heading">
      <div className={`section-container ${styles.layout}`}>
        <h2 id="about-heading" className={styles.label}>
          About
        </h2>

        <div>
          <Reveal>
            <p className={styles.lede}>{about.lede}</p>
          </Reveal>

          <Reveal delay={90}>
            <dl className={styles.record}>
              {record.map((row) => (
                <div key={row.term}>
                  <dt>{row.term}</dt>
                  <dd>
                    {row.detail}
                    {row.note && <span>{row.note}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <p className={styles.links}>
            <Link to="/about">More about me →</Link>
            {about.resumeHref && (
              <a href={about.resumeHref} download>
                Download resume
              </a>
            )}
            <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            {siteConfig.social.github && (
              <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">
                GitHub ↗<span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            )}
            <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">
              Instagram ↗<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <a href={siteConfig.social.x} target="_blank" rel="noopener noreferrer">
              X ↗<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
