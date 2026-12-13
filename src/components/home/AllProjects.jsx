import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { disciplines, projects, projectTypes } from '../../data/projects';
import GalleryDialog from './GalleryDialog';
import { EmbedDialog, ProjectCard } from './ProjectCard';
import styles from './ProjectShowcase.module.css';

const TYPE_ORDER = Object.keys(projectTypes);

// The full list of work, grouped by discipline (design, development, craft)
// with filters. Lives on the all-projects page.
export default function AllProjects() {
  // a link can arrive with a filter already chosen: /work?show=design
  const [params] = useSearchParams();
  const [filter, setFilter] = useState(() => {
    const asked = params.get('show');
    return asked && Object.hasOwn(disciplines, asked) ? asked : 'all';
  });
  const [playing, setPlaying] = useState(null);
  const [gallery, setGallery] = useState(null);

  // one group per discipline that actually has work in it
  const groups = Object.entries(disciplines)
    .map(([key, discipline]) => ({
      key,
      ...discipline,
      // cards follow the order of the types in projectTypes (a stable sort,
      // so projects of one type keep the order they have in the data file)
      items: projects
        .filter((p) => projectTypes[p.type].discipline === key)
        .sort((a, b) => Boolean(a.lockId) - Boolean(b.lockId) || TYPE_ORDER.indexOf(a.type) - TYPE_ORDER.indexOf(b.type)),
    }))
    .filter((group) => group.items.length);
  const visibleGroups = filter === 'all' ? groups : groups.filter((group) => group.key === filter);

  return (
    <div>
      <div className={styles.filters} role="group" aria-label="Filter work by discipline">
        {[{ key: 'all', label: 'All', count: projects.length }, ...groups].map((group) => (
          <button
            key={group.key}
            type="button"
            data-skin="chip"
            className={`${styles.chip} ${filter === group.key ? styles.chipActive : ''}`}
            aria-pressed={filter === group.key}
            onClick={() => setFilter(group.key)}
          >
            {group.label}
            <span className={styles.count}>{group.count ?? group.items.length}</span>
          </button>
        ))}
      </div>

      {visibleGroups.map((group) => (
        <div
          key={group.key}
          className={`${styles.group} ${styles[`group_${group.accent}`]}`}
          role="group"
          aria-labelledby={`work-group-${group.key}`}
        >
          <div className={styles.groupHeader} data-skin="group-header">
            <h2 id={`work-group-${group.key}`} className={styles.groupTitle}>
              {group.label}
            </h2>
            <p className={styles.groupBlurb}>{group.blurb}</p>
          </div>

          {/* an odd group opens with one across the page, so no card is stranded */}
          <ul className={`${styles.shelf} ${group.items.length === 3 ? styles.shelfThree : ''}`}>
            {group.items.map((project, i) => {
              const lead = i === 0 && group.items.length % 2 === 1 && group.items.length !== 3;
              return (
                <li
                  key={project.id}
                  data-across={lead || undefined}
                  className={`${styles.item} ${lead ? styles.itemAcross : ''}`}
                >
                  <ProjectCard
                    project={project}
                    lead={lead}
                    sizes={lead ? '(min-width: 900px) 55vw, 92vw' : '(min-width: 700px) 46vw, 92vw'}
                    onOpen={project.gallery ? setGallery : setPlaying}
                  />
                </li>
              );
            })}
          </ul>
        </div>
      ))}

      <EmbedDialog video={playing} onClose={() => setPlaying(null)} />
      <GalleryDialog project={gallery} onClose={() => setGallery(null)} />
    </div>
  );
}
