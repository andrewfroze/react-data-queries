import { Loader } from '@/shared/ui/Loader/Loader.tsx';
import styles from '../RepositoryDetailsPage.module.css';

export const PageLoader = () => (
  <main className={styles.page}>
    <Loader message="LOADING REPOSITORY DATA" />
  </main>
);
