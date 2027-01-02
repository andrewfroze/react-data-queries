import { useParams, useSearchParams } from 'react-router-dom';

import { githubApi } from '@/features/github/githubApi';
import type { PublicUser } from '@/features/github/models/User';
import { Loader } from '@/shared/ui/Loader/Loader';
import { ErrorMessage } from '@/shared/ui/ErrorMessage/ErrorMessage';

import styles from './UserDetailsPage.module.css';
import { DetailsBasePage } from '@/pages/DetailsBasePage/DetailsBasePage';
import { getPollingInterval } from '@/shared/utils/envVariables';
import { RepositoryList } from '@/entities/repository/ui/RepositoryList/RepositoryList.tsx';
import { Pagination } from '@/features/github-search/ui/Pagination/Pagination.tsx';
import { useAppSelector } from '@/app/store/hooks.ts';
import { selectConnected } from '@/app/store/selectors.ts';
import { StartPage } from '@/pages/StartPage/StartPage.tsx';
import { ResultsHeader } from '@/widgets/results-header/ResultsHeader.tsx';

export const UserDetailsPage = () => {
  const connected = useAppSelector(selectConnected);
  const { username } = useParams<{ username: string }>();
  const {
    data: user,
    isLoading,
    isError,
    refetch,
  } = githubApi.useGetUserQuery(username ?? '', {
    skip: !connected || !username,
    pollingInterval: getPollingInterval(),
  });

  if (!connected) {
    return <StartPage />;
  }

  if (!username) return <PageMessage message="Username is missing from the URL." />;
  if (isLoading) return <PageLoader />;
  if (isError || !user) {
    return <PageMessage message="Unable to load user profile." onRetry={() => void refetch()} />;
  }

  return <UserProfile user={user} />;
};

const PageLoader = () => (
  <main className={styles.page}>
    <Loader message="LOADING USER PROFILE" />
  </main>
);

interface PageMessageProps {
  message: string;
  onRetry?: () => void;
}

const PageMessage = ({ message, onRetry }: PageMessageProps) => (
  <main className={styles.page}>
    <ErrorMessage message={message} onRetry={onRetry} />
  </main>
);

interface UserProfileProps {
  user: PublicUser;
}

const UserProfile = ({ user }: UserProfileProps) => {
  const [searchParams] = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;
  const perPage = 12;

  const {
    data: repositories,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = githubApi.useGetReposQuery(
    { username: user.login, page, perPage },
    {
      pollingInterval: getPollingInterval(),
    },
  );
  const totalPages = repositories ? Math.ceil(user.public_repos / perPage) : 1;

  return (
    <DetailsBasePage>
      <section className={styles.profile}>
        <UserIdentity user={user} />
        {user.bio && <p className={styles.bio}>{user.bio}</p>}
        <UserStats user={user} />
        <UserMetadata user={user} />
        <a className={styles.githubLink} href={user.html_url} target="_blank" rel="noreferrer">
          OPEN GITHUB PROFILE ↗
        </a>
      </section>
      {isLoading && <Loader message="LOADING REPOSITORIES" />}
      {isError && <ErrorMessage message="Unable to load repositories." onRetry={refetch} />}
      {repositories &&
        (repositories.length > 0 ? (
          <>
            <ResultsHeader
              title="REPOSITORIES"
              isRefreshable={true}
              isFetching={isFetching}
              onRefresh={refetch}
            />
            <RepositoryList repositories={repositories} />
            <Pagination currentPage={page} totalPages={totalPages} />
          </>
        ) : (
          <PageMessage message="User has no public repositories." />
        ))}
    </DetailsBasePage>
  );
};

const UserIdentity = ({ user }: UserProfileProps) => (
  <div className={styles.identity}>
    <img className={styles.avatar} src={user.avatar_url} alt={`${user.login} avatar`} />
    <div>
      <p className={styles.eyebrow}>USER PROFILE // DETECTED</p>
      <h1 className={styles.name}>{user.login}</h1>
      {user.name && <p className={styles.fullName}>{user.name}</p>}
    </div>
  </div>
);

const UserStats = ({ user }: UserProfileProps) => (
  <div className={styles.stats}>
    <Stat label="PUBLIC REPOS" value={user.public_repos} />
    <Stat label="FOLLOWERS" value={user.followers} />
    <Stat label="FOLLOWING" value={user.following} />
    <Stat label="PUBLIC GISTS" value={user.public_gists} />
  </div>
);

const UserMetadata = ({ user }: UserProfileProps) => (
  <div className={styles.metadata}>
    {user.company && <Metadata label="COMPANY" value={user.company} />}
    {user.location && <Metadata label="LOCATION" value={user.location} />}
    {user.blog && <Metadata label="WEBSITE" value={user.blog} href={getWebsiteUrl(user.blog)} />}
    {user.email && <Metadata label="EMAIL" value={user.email} />}
  </div>
);

const getWebsiteUrl = (website: string) =>
  website.startsWith('http') ? website : `https://${website}`;

interface StatProps {
  label: string;
  value: number;
}

const Stat = ({ label, value }: StatProps) => (
  <div className={styles.stat}>
    <span className={styles.statValue}>{value.toLocaleString()}</span>
    <span className={styles.statLabel}>{label}</span>
  </div>
);

interface MetadataProps {
  label: string;
  value: string;
  href?: string;
}

const Metadata = ({ label, value, href }: MetadataProps) => (
  <div className={styles.metadataItem}>
    <span>{label}</span>
    {href ? (
      <a href={href} target="_blank" rel="noreferrer">
        {value}
      </a>
    ) : (
      <strong>{value}</strong>
    )}
  </div>
);
