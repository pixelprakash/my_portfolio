import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../../data/siteConfig';
import styles from './Footer.module.css';

// A sign-off rather than a contact table: the address is the biggest thing here.
export default function Footer() {
  const year = new Date().getFullYear();
  // the contact page has already said all this: it gets the small print only
  const signOff = useLocation().pathname !== '/contact';

  return (
    <footer
      id="contact"
      className={`${styles.footer} ${signOff ? '' : styles.brief}`}
      data-skin="footer"
    >
      <div className="section-container">
        {signOff && (
          <>
            <h2 className={styles.heading}>Have something to design or build? Write to me.</h2>

            <a className={styles.email} href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>

            <p className={styles.elsewhere}>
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
              <span>{siteConfig.location}</span>
            </p>
          </>
        )}

        <div className={styles.bottom}>
          <nav className={styles.quickLinks} aria-label="Footer">
            {siteConfig.footerLinks
              .filter((link) => !link.href.startsWith('http'))
              .map((link) => (
                <Link key={link.label} to={link.href}>
                  {link.label}
                </Link>
              ))}
          </nav>
          <p className={styles.meta}>
            © {year} {siteConfig.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
