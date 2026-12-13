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

          <Link to="/work" className={styles.topLink}>
            All {projects.length} projects
            <span aria-hidden="true">→</span>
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
