import styles from './Loader.module.css';

interface LoaderProps {
  message?: string;
}

export const Loader = ({ message = 'LOADING' }: LoaderProps) => (
  <output aria-live="polite">
    <span>{message}</span>
    <span className={styles.dots} aria-hidden="true"></span>
  </output>
);
