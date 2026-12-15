import { useEffect, useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { useDocumentHead } from '../hooks/useDocumentHead';
import styles from './ContactPage.module.css';

// the two pills, as two ways to start an email
const STARTS = [
  { label: 'I need something designed', subject: 'Design work', tone: 'blue' },
  { label: 'I need something built', subject: 'Development work', tone: 'red' },
];

const timeThere = () =>
  new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date());

export default function ContactPage() {
  const [time, setTime] = useState(timeThere);
  const [copied, setCopied] = useState(false);

  useDocumentHead({
    title: 'Contact',
    description: `Write to ${siteConfig.name} about design or development work. Based in ${siteConfig.location}.`,
    path: '/contact',
  });

  useEffect(() => {
    const clock = window.setInterval(() => setTime(timeThere()), 15000);
    return () => window.clearInterval(clock);
  }, []);

  useEffect(() => {
    if (!copied) return undefined;
    const reset = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(reset);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
    } catch {
      // no clipboard access: the address is on screen to select
    }
  }

  return (
    <div className={styles.page}>
      <div className="section-container">
        <p className={styles.aside}>Contact</p>
        <h1 className={styles.title}>Have something to design or build? Write to me.</h1>

        <div className={styles.address}>
          <a className={styles.email} href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
          <button type="button" className={styles.copy} onClick={copy}>
            {copied ? 'Copied' : 'Copy address'}
          </button>
          <span className="visually-hidden" role="status">
            {copied ? 'Email address copied' : ''}
          </span>
        </div>

        <ul className={styles.starts}>
          {STARTS.map((start) => (
            <li key={start.tone}>
              <a
                className={`${styles.start} ${styles[start.tone]}`}
                href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(start.subject)}`}
              >
                <span className={styles.pill} aria-hidden="true" />
                {start.label}
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>

        <dl className={styles.record}>
          <div>
            <dt>LinkedIn</dt>
            <dd>
              <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
                Surya Prakash Musunuri ↗
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </dd>
          </div>
          {siteConfig.social.github && (
            <div>
              <dt>GitHub</dt>
              <dd>
                <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">
                  pixelprakash ↗<span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </dd>
            </div>
          )}
          <div>
            <dt>Instagram</dt>
            <dd>
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">
                pixelprakash ↗<span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </dd>
          </div>
          <div>
            <dt>X</dt>
            <dd>
              <a href={siteConfig.social.x} target="_blank" rel="noopener noreferrer">
                pixelprakash ↗<span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </dd>
          </div>
          <div>
            <dt>Based in</dt>
            <dd>
              {siteConfig.location}
              <span className={styles.clock}>It&rsquo;s {time} there now.</span>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
