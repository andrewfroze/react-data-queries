import styles from '../UserDetailsPage.module.css';

interface MetadataProps {
  label: string;
  value: string;
  href?: string;
}

export const Metadata = ({ label, value, href }: MetadataProps) => (
  <div className={styles.metadataItem}>
    <span>{label}</span>
    {href ? (
      <a href={href} target="_blank" rel="noreferrer">
        {value}
      </a>
    ) : (
      <strong>{value}</strong>
    )}
  </div>
);
