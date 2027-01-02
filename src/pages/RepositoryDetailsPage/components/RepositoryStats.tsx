import styles from '@/pages/RepositoryDetailsPage/RepositoryDetailsPage.module.css';
import { Stat } from '@/shared/ui/Stat/Stat.tsx';
import type { RepositoryDetailsProps } from '@/pages/RepositoryDetailsPage/components/RepositoryDetailsProps.ts';

export const RepositoryStats = ({ repository }: RepositoryDetailsProps) => (
  <div className={styles.stats}>
    <Stat label="STARS" value={repository.stargazers_count} />
    <Stat label="FORKS" value={repository.forks_count} />
    <Stat label="WATCHERS" value={repository.watchers_count} />
    <Stat label="OPEN ISSUES" value={repository.open_issues_count} />
  </div>
);
