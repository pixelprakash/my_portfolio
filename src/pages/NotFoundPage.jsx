import { Link } from 'react-router-dom';
import { useDocumentHead } from '../hooks/useDocumentHead';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  useDocumentHead({
    title: 'Page not found',
    description: 'The page you were looking for could not be found.',
  });

  return (
    <section className={`section-container ${styles.page}`}>
      <h1 className={styles.title} data-skin="page-title">You took the other pill.</h1>
      <p>There is nothing at this address. It may have moved, or it was never here.</p>
      <p className={styles.ways}>
        <Link to="/">Go to the home page</Link>
        <Link to="/work">See all projects</Link>
      </p>
    </section>
  );
}
