import { Loader } from '@/shared/ui/Loader/Loader';
import styles from '../UserDetailsPage.module.css';

export const PageLoader = () => (
  <main className={styles.page}>
    <Loader message="LOADING USER PROFILE" />
  </main>
);
