import { Link } from 'react-router-dom';
import styles from '@/pages/RepositoryDetailsPage/RepositoryDetailsPage.module.css';
import type { RepositoryDetailsProps } from '@/pages/RepositoryDetailsPage/components/RepositoryDetailsProps.ts';

export const RepositoryOwner = ({ repository }: RepositoryDetailsProps) => (
  <Link to={`/users/${repository.owner.login}`} className={styles.owner}>
    <img src={repository.owner.avatar_url} alt="" className={styles.ownerAvatar} />
    {repository.owner.login}
  </Link>
);
