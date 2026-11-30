import { useEffect } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { useLayoutMode } from '../../hooks/useLayoutMode';
import { trackPageView } from '../../lib/analytics';
import { cx } from '../../lib/cx';
import { redirectFor, ROUTES, tabFor } from '../../routes';
import { useTrainingStore } from '../../state/trainingStore';
import styles from './AppShell.module.css';
import { Rail } from './Rail';

const APP_NAME = 'CNN Digit AI';

/**
 * The outer frame, chosen by the layout:
 *   phone   - the page background; each screen brings its own header and buttons
 *   tablet  - the wide background; each page brings its header with the tab switch
 *   desktop - the rail on the left, the page's panes on the right
 */
export function AppShell() {
  const mode = useLayoutMode();
  const { pathname } = useLocation();
  const tab = tabFor(pathname);
  // Training has nothing to show while idle: before the first run, and after "Back to settings".
  const idle = useTrainingStore((state) => state.phase === 'idle');

  // The titles carry the words people search for; index.html starts with the Recognize one.
  useEffect(() => {
    document.title =
      tab === 'train'
        ? `Train a CNN on MNIST in Your Browser · ${APP_NAME}`
        : 'Handwritten Digit Recognizer Online: MNIST CNN Demo';
  }, [tab]);

  // A screen that is already on the page in this layout has no address of its own.
  const target = redirectFor(pathname, mode) ?? (pathname === ROUTES.training && idle ? ROUTES.train : null);
  // One page view per address the visitor actually lands on (not the ones redirected away).
  useEffect(() => {
    if (!target) trackPageView(pathname);
  }, [pathname, target]);

  if (target) return <Navigate to={target} replace />;

  return (
    <div className={cx(styles.app, styles[mode])} data-layout={mode}>
      {mode === 'desktop' && <Rail />}
      <div className={styles.content}>
        <Outlet />
      </div>
    </div>
  );
}
