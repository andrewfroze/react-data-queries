import { Loader } from '@/shared/ui/Loader/Loader.tsx';
import { ErrorMessage } from '@/shared/ui/ErrorMessage/ErrorMessage.tsx';
import { EmptyState } from '@/shared/ui/EmptyState/EmptyState.tsx';
import SearchResultsList from '@/pages/ExplorerPage/components/SearchResultsList.tsx';
import type { ResultsContentProps } from '@/pages/ExplorerPage/components/types';

export const ResultsContent = (props: ResultsContentProps) => {
  const { activeQuery, repositories, users, totalPages } = props.queries;
  const isInitialLoading = activeQuery.isLoading;
  const hasResults = props.mode === 'repositories' ? repositories.length > 0 : users.length > 0;

  if (isInitialLoading) {
    return <Loader message="SEARCHING GITHUB NETWORK" />;
  }

  if (activeQuery.isError) {
    return (
      <ErrorMessage message="Unable to retrieve data from GitHub." onRetry={props.onRefresh} />
    );
  }

  if (!props.query) {
    return (
      <EmptyState title="AWAITING INPUT" description="Enter a search query to explore GitHub." />
    );
  }

  if (!hasResults) {
    return <EmptyState title="NO RESULTS FOUND" description="Try another search query." />;
  }

  return <SearchResultsList {...props} totalPages={totalPages} />;
};
