import styles from '@/pages/RepositoryDetailsPage/RepositoryDetailsPage.module.css';

interface MetadataProps {
  label: string;
  value: string;
}

export const Metadata = ({ label, value }: MetadataProps) => (
  <div className={styles.metadataItem}>
    <span>{label}</span>
    <strong>{value}</strong>
  </div>
);
