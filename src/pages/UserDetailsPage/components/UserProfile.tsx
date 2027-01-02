import styles from '@/pages/UserDetailsPage/UserDetailsPage.module.css';
import { useSearchParams } from 'react-router-dom';
import { githubApi } from '@/features/github/githubApi.ts';
import { getPollingInterval } from '@/shared/utils/envVariables.ts';
import { DetailsBasePage } from '@/pages/DetailsBasePage/DetailsBasePage.tsx';
import { UserStats } from '@/pages/UserDetailsPage/components/UserStats.tsx';
import type { UserProfileProps } from '@/pages/UserDetailsPage/components/UserProfileProps.ts';
import { Loader } from '@/shared/ui/Loader/Loader.tsx';
import { ErrorMessage } from '@/shared/ui/ErrorMessage/ErrorMessage.tsx';
import { ResultsHeader } from '@/widgets/results-header/ResultsHeader.tsx';
import { RepositoryList } from '@/entities/repository/ui/RepositoryList/RepositoryList.tsx';
import { Pagination } from '@/features/github-search/ui/Pagination/Pagination.tsx';
import { PageMessage } from '@/pages/UserDetailsPage/components/PageMessage.tsx';
import { UserIdentity } from '@/pages/UserDetailsPage/components/UserIdentity.tsx';
import { UserMetadata } from '@/pages/UserDetailsPage/components/UserMetadata.tsx';

export const UserProfile = ({ user }: UserProfileProps) => {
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
