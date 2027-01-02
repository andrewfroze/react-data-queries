import { useParams } from 'react-router-dom';
import { githubApi } from '@/features/github/githubApi';
import { getPollingInterval } from '@/shared/utils/envVariables.ts';
import { useAppSelector } from '@/app/store/hooks.ts';
import { selectConnected } from '@/app/store/selectors.ts';
import { StartPage } from '@/pages/StartPage/StartPage.tsx';
import { PageLoader } from '@/pages/UserDetailsPage/components/PageLoader.tsx';
import { PageMessage } from '@/shared/ui/PageMessage/PageMessage.tsx';
import { RepositoryDetails } from '@/pages/RepositoryDetailsPage/components/RepositoryDetails.tsx';

export const RepositoryDetailsPage = () => {
  const connected = useAppSelector(selectConnected);
  const { owner, repo } = useParams<{ owner: string; repo: string }>();
  const {
    data: repository,
    isLoading,
    isError,
    refetch,
  } = githubApi.useGetRepositoryQuery(
    { owner: owner ?? '', repo: repo ?? '' },
    { skip: !connected || !owner || !repo, pollingInterval: getPollingInterval() },
  );

  if (!connected) {
    return <StartPage />;
  }

  if (!owner || !repo) return <PageMessage message="Repository identifier is missing." />;
  if (isLoading) return <PageLoader />;
  if (isError || !repository) {
    return <PageMessage message="Unable to load repository information." onRetry={refetch} />;
  }

  return <RepositoryDetails repository={repository} />;
};
