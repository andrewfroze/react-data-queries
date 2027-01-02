import type { PublicUser } from '@/features/github/models/User';
import styles from '../UserDetailsPage.module.css';
import { Stat } from '@/shared/ui/Stat/Stat.tsx';

interface UserStatsProps {
  user: PublicUser;
}

export const UserStats = ({ user }: UserStatsProps) => (
  <div className={styles.stats}>
    <Stat label="PUBLIC REPOS" value={user.public_repos} />
    <Stat label="FOLLOWERS" value={user.followers} />
    <Stat label="FOLLOWING" value={user.following} />
    <Stat label="PUBLIC GISTS" value={user.public_gists} />
  </div>
);
