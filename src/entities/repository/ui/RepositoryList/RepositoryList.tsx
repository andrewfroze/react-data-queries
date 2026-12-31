import type { Repository } from '@/features/github/models';
import { RepositoryCard } from '../RepositoryCard/RepositoryCard';

import styles from './RepositoryList.module.css';

interface RepositoryListProps {
  repositories: Repository[];
}

export const RepositoryList = ({ repositories }: RepositoryListProps) => {
  return (
    <div className={styles.list}>
      {repositories.map((repository) => (
        <RepositoryCard key={repository.id} repository={repository} />
      ))}
    </div>
  );
};
