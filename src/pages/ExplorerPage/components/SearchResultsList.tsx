import { UserList } from '@/entities/user/ui/UserList/UserList';
import { RepositoryList } from '@/entities/repository/ui/RepositoryList/RepositoryList';
import { Pagination } from '@/features/github-search/ui/Pagination/Pagination';
import type { ResultsContentProps } from '@/pages/ExplorerPage/components/types';

import { Loader } from '@/shared/ui/Loader/Loader.tsx';

const SearchResultsList = (props: ResultsContentProps & { totalPages: number }) => {
  return (
    <>
      {props.queries.activeQuery.isFetching && <Loader message="SYNCING WITH GITHUB" />}
      {props.mode === 'repositories' ? (
        <RepositoryList repositories={props.queries.repositories} />
      ) : (
        <UserList users={props.queries.users} />
      )}
      {props.totalPages > 1 && (
        <Pagination currentPage={props.page} totalPages={props.totalPages} />
      )}
    </>
  );
};

export default SearchResultsList;
