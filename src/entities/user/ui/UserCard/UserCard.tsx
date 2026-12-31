import { useNavigate } from 'react-router-dom';
import type { SimpleUser } from '@/features/github/models';
import styles from './UserCard.module.css';

interface UserCardProps {
  user: SimpleUser;
}

export const UserCard = ({ user }: UserCardProps) => {
  const navigate = useNavigate();

  const handleSelect = () => {
    navigate(`/users/${user.login}`);
  };

  return (
    <article className={styles.card}>
      <img className={styles.avatar} src={user.avatar_url} alt={`${user.login} avatar`} />
      <div className={styles.info}>
        <h3 className={styles.name}>{user.login}</h3>
        <p className={styles.type}>{user.type}</p>
      </div>
      <button className={styles.button} type="button" onClick={handleSelect}>
        VIEW PROFILE
      </button>
    </article>
  );
};
