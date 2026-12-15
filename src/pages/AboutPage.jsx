import { Link } from 'react-router-dom';
import { about } from '../data/about';
import { siteConfig } from '../data/siteConfig';
import { disciplines, projects, projectTypes } from '../data/projects';
import { useDocumentHead } from '../hooks/useDocumentHead';
import portrait from '../assets/about-portrait.jpg';
import portraitSmall from '../assets/about-portrait-600.jpg';
import styles from './AboutPage.module.css';

const countIn = (discipline) =>
  projects.filter((project) => projectTypes[project.type].discipline === discipline).length;

export default function AboutPage() {
  const { design, development } = siteConfig.experience;

  useDocumentHead({
    title: 'About',
    description: about.lede,
    path: '/about',
  });

  // the two pills again: one side each
  const sides = [
    {
      key: 'design',
      title: 'Design',
      years: design.years,
      label: 'years of professional experience',
      tools: about.tools.design,
      link: `See the ${countIn('design')} design projects`,
      tone: styles.blue,
    },
    {
      key: 'development',
      title: 'Development',
      years: development.years,
      label: 'years of computer science study and hands-on work',
      tools: about.tools.development,
      link: `See the ${countIn('development')} websites`,
      tone: styles.red,
    },
  ];

  return (
    <div className={styles.page}>
      <div className="section-container">
        <header className={styles.intro}>
          <div>
            <p className={styles.aside}>About</p>
            <h1 className={styles.lede}>{about.lede}</h1>
            <p className={styles.now}>
              I&rsquo;m a {design.now.role} at {design.now.at}.
            </p>
            <p className={styles.story}>{about.story}</p>
          </div>

          <figure className={styles.portrait}>
            <img
              src={portrait}
              srcSet={`${portraitSmall} 600w, ${portrait} 940w`}
              sizes="(min-width: 900px) 460px, 92vw"
              alt="Surya Prakash Musunuri at a UXINDIA event, in glasses and a blue blazer"
              width="940"
              height="1175"
            />
          </figure>
        </header>

        <div className={styles.sides}>
          {sides.map((side) => (
            <section
              key={side.key}
              className={`${styles.side} ${side.tone}`}
              aria-labelledby={`side-${side.key}`}
            >
              <h2 id={`side-${side.key}`} className={styles.sideTitle}>
                <span className={styles.pill} aria-hidden="true" />
                {side.title}
              </h2>
              <p className={styles.years}>
                <strong>{side.years}</strong>
                <span>{side.label}</span>
              </p>
              <ul className={styles.tools}>
                {side.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
              <Link to={`/work?show=${side.key}`} className={styles.go}>
                {side.link} <span aria-hidden="true">→</span>
              </Link>
            </section>
          ))}
        </div>

        <div className={styles.after}>
          <p>
            {disciplines.craft.blurb}{' '}
            <Link to="/work?show=craft">See the {countIn('craft')} pieces</Link>
          </p>
          <p className={styles.elsewhere}>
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
    </div>
  );
}
