import styles from '@/pages/UserDetailsPage/UserDetailsPage.module.css';
import type { UserProfileProps } from '@/pages/UserDetailsPage/components/UserProfileProps.ts';
import { Metadata } from '@/pages/UserDetailsPage/components/Metadata.tsx';
import { getWebsiteUrl } from '@/pages/UserDetailsPage/components/utils/getWebsiteUrl.ts';

export const UserMetadata = ({ user }: UserProfileProps) => (
  <div className={styles.metadata}>
    {user.company && <Metadata label="COMPANY" value={user.company} />}
    {user.location && <Metadata label="LOCATION" value={user.location} />}
    {user.blog && <Metadata label="WEBSITE" value={user.blog} href={getWebsiteUrl(user.blog)} />}
    {user.email && <Metadata label="EMAIL" value={user.email} />}
  </div>
);
