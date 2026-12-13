import { useState } from 'react';
import { Link } from 'react-router-dom';
import { featuredProjects, projects } from '../../data/projects';
import { EmbedDialog, ProjectCard } from './ProjectCard';
import Reveal from '../common/Reveal';
import sectionStyles from './Works.module.css';
import styles from './ProjectShowcase.module.css';

// Larger cards than the full list: two across on anything wider than a phone.
const FEATURED_SIZES = '(min-width: 1280px) 600px, (min-width: 700px) 46vw, 92vw';
// The lead card spans the full width, with its cover in the left 55%.
const LEAD_SIZES = '(min-width: 900px) 55vw, 92vw';
const PLACES = ['lead', 'half', 'half', 'strip'];
// three of the projects not shown here, kept in a small pile by the link to them
const PILE = ['granitian-branding', 'penny-wise-expense-tracker', 'golden-age-industrial-design']
  .map((id) => projects.find((project) => project.id === id)?.cover)
  .filter(Boolean);

// The home page's work section: the projects picked to be looked at first, each
// set in its own place. Everything else is one click away on the
// all-projects page.
export default function FeaturedWork() {
  const [playing, setPlaying] = useState(null);

  return (
    <section id="work" className={sectionStyles.section} aria-labelledby="work-heading">
      <div className="section-container">
        <div className={styles.sectionTop}>
          <Reveal className={sectionStyles.header}>
            <h2 id="work-heading" className={styles.sectionHeading}>
              Selected work
            </h2>
          </Reveal>

          <Link to="/work" className={styles.rest}>
            <span className={styles.pile} aria-hidden="true">
              {PILE.map((cover) => (
                <img key={cover} src={cover} alt="" loading="lazy" decoding="async" />
              ))}
            </span>
            <span className={styles.restText}>
              <span className={styles.restTitle}>All {projects.length} projects</span>
              <span className={styles.restNote}>Websites, brands, apps, film and photos</span>
            </span>
            <span className={styles.restArrow} aria-hidden="true">
              →
            </span>
          </Link>
        </div>

        <ul className={styles.spread}>
          {featuredProjects.map((project, index) => {
            // each has its own place: a lead, a pair, then a slim row
            const place = PLACES[index] ?? 'wide';
            const sideways = place === 'lead' || place === 'strip';
            return (
              <Reveal
                as="li"
                key={project.id}
                delay={index === 2 ? 110 : 0}
                className={`${styles.item} ${styles[`place_${place}`]}`}
              >
                <ProjectCard
                  project={project}
                  lead={sideways}
                  sizes={place === 'lead' ? LEAD_SIZES : FEATURED_SIZES}
                  onOpen={setPlaying}
                />
              </Reveal>
            );
          })}
        </ul>
      </div>

      <EmbedDialog video={playing} onClose={() => setPlaying(null)} />
    </section>
  );
}
