import { useNavigate } from 'react-router-dom';
import type { Repository } from '@/features/github/models';
import styles from './RepositoryCard.module.css';

interface RepositoryCardProps {
  repository: Repository;
}

export const RepositoryCard = ({ repository }: RepositoryCardProps) => {
  const navigate = useNavigate();

  const handleSelect = () => {
    navigate(`/repositories/${repository.owner.login}/${repository.name}`);
  };

  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{repository.full_name}</h3>
      <p className={styles.description}>{repository.description ?? 'No description provided.'}</p>
      <div className={styles.meta}>
        <span>★ {repository.stargazers_count}</span>
        <span>Forks: {repository.forks_count}</span>
        <span>{repository.language ?? 'Unknown'}</span>
      </div>
      <button className={styles.button} type="button" onClick={handleSelect}>
        VIEW DETAILS
      </button>
    </article>
  );
};
