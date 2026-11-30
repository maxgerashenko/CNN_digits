import { cx } from '../../lib/cx';
import styles from './AboutLink.module.css';

/**
 * A link to the plain "How it works" page (about/index.html). It is a normal
 * page, not an app screen, so this is a plain link and not a router link.
 */
export function AboutLink({ className }: { className?: string }) {
  return (
    <a href="./about/" className={cx(styles.link, className)}>
      How it works
    </a>
  );
}
