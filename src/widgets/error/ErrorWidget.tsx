import { Link } from 'react-router-dom';

import styles from './ErrorWidget.module.css';

interface ErrorWidgetProps {
  prefixChildren?: React.ReactNode;
  errorMessage: string;
  description?: string;
}

export const ErrorWidget = ({ prefixChildren, errorMessage, description }: ErrorWidgetProps) => {
  return (
    <main className={styles.page}>
      <section className={styles.content} aria-labelledby="error-title">
        {prefixChildren}
        <h1 className={styles.title} id="error-title">
          {errorMessage}
        </h1>
        {description && <p className={styles.description}>{description}</p>}
        <Link className={styles.homeLink} to="/">
          <span aria-hidden="true">{'>'}_</span> BACK TO EXPLORER
        </Link>
      </section>
    </main>
  );
};
