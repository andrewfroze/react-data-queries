import styles from '@/pages/DetailsBasePage/DetailsBasePage.module.css';
import { Button } from '@/shared/ui/Button/Button';

interface DetailsBasePageProps {
  children: React.ReactNode;
}

export const DetailsBasePage = ({ children }: DetailsBasePageProps) => (
  <section className={styles.page}>
    <Button
      className={styles.backButton}
      onClick={() => {
        window.history.back();
      }}
    >
      {'<'}
    </Button>
    {children}
  </section>
);
