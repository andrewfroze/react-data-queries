import { useParams } from 'react-router-dom';
import { githubApi } from '@/features/github/githubApi';
import { PageLoader } from './components/PageLoader';
import { getPollingInterval } from '@/shared/utils/envVariables';
import { useAppSelector } from '@/app/store/hooks.ts';
import { selectConnected } from '@/app/store/selectors.ts';
import { StartPage } from '@/pages/StartPage/StartPage.tsx';
import { UserProfile } from '@/pages/UserDetailsPage/components/UserProfile.tsx';
import { PageMessage } from '@/shared/ui/PageMessage/PageMessage.tsx';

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
