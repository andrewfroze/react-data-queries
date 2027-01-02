import { Metadata } from '@/pages/UserDetailsPage/components/Metadata.tsx';
import type { RepositoryDetailsProps } from '@/pages/RepositoryDetailsPage/components/RepositoryDetailsProps.ts';
import styles from '@/pages/RepositoryDetailsPage/RepositoryDetailsPage.module.css';
import { formatDate } from '@/pages/RepositoryDetailsPage/components/utils/formatDate.ts';

export const RepositoryMetadata = ({ repository }: RepositoryDetailsProps) => (
  <div className={styles.metadata}>
    <Metadata label="LANGUAGE" value={repository.language ?? 'Unknown'} />
    <Metadata label="VISIBILITY" value={repository.visibility} />
    <Metadata label="DEFAULT BRANCH" value={repository.default_branch} />
    <Metadata label="CREATED" value={formatDate(repository.created_at)} />
    <Metadata label="UPDATED" value={formatDate(repository.updated_at)} />
  </div>
);
