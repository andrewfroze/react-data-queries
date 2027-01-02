import styles from '@/pages/RepositoryDetailsPage/RepositoryDetailsPage.module.css';

interface StatProps {
  label: string;
  value: number;
}

export const Stat = ({ label, value }: StatProps) => (
  <div className={styles.stat}>
    <span className={styles.statValue}>{value.toLocaleString()}</span>
    <span className={styles.statLabel}>{label}</span>
  </div>
);
