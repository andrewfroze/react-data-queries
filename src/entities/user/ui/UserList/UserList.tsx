import styles from './UserList.module.css';
import type { SimpleUser } from '@/features/github/models';
import { UserCard } from '../UserCard/UserCard';

interface UserListProps {
  users: SimpleUser[];
}

export const UserList = ({ users }: UserListProps) => (
  <div className={styles.list}>
    {users.map((user) => (
      <UserCard key={user.id} user={user} />
    ))}
  </div>
);
