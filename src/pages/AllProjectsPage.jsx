import Breadcrumbs from '../components/common/Breadcrumbs';
import BackButton from '../components/common/BackButton';
import AllProjects from '../components/home/AllProjects';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { projects } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import styles from './AllProjectsPage.module.css';

export default function AllProjectsPage() {
  useDocumentHead({
    title: 'All projects',
    description: `All ${projects.length} projects by ${siteConfig.name}: websites, app design, branding, visual design, film and photography.`,
    path: '/work',
  });

  return (
    <div className={styles.page}>
      <div className="section-container">
        <div className={styles.topRow}>
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'All projects' }]} />
          <BackButton fallbackTo="/#work" label="Back to selected work" />
        </div>

        <header className={styles.header}>
          <h1 className={styles.title} data-skin="page-title">All projects</h1>
          <p className={styles.description}>
            {projects.length} projects: websites, apps, brands, visual design, film and photography.
          </p>
        </header>

        <AllProjects />
      </div>
    </div>
  );
}
