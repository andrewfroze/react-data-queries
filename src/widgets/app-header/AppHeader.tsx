import { Link } from 'react-router-dom';
import styles from './AppHeader.module.css';
import { useAppSelector } from '@/app/store/hooks.ts';
import { selectConnected } from '@/app/store/selectors.ts';

export const AppHeader = () => {
  const connected = useAppSelector(selectConnected);
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.brand} aria-label="GitHub Explorer home">
        <span className={styles.prompt}>{'>'}_</span>
        <h1 className={styles.title}>
          GITHUB://EXPLORER<span className={styles.cursor}>_</span>
        </h1>
      </Link>
      <span className={styles.status}>
        <span
          className={connected ? styles.statusDotOnline : styles.statusDotOffline}
          aria-hidden="true"
        />
        {connected ? 'SYSTEM ONLINE' : 'SYSTEM OFFLINE'}
      </span>
    </header>
  );
};
