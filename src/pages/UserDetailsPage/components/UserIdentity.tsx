import type { UserProfileProps } from '@/pages/UserDetailsPage/components/UserProfileProps.ts';
import styles from '@/pages/UserDetailsPage/UserDetailsPage.module.css';

export const UserIdentity = ({ user }: UserProfileProps) => (
  <div className={styles.identity}>
    <img className={styles.avatar} src={user.avatar_url} alt={`${user.login} avatar`} />
    <div>
      <p className={styles.eyebrow}>USER PROFILE // DETECTED</p>
      <h1 className={styles.name}>{user.login}</h1>
      {user.name && <p className={styles.fullName}>{user.name}</p>}
    </div>
  </div>
);
