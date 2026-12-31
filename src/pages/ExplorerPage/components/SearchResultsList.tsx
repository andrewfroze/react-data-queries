import { UserList } from '@/entities/user/ui/UserList/UserList';
import { RepositoryList } from '@/entities/repository/ui/RepositoryList/RepositoryList';
import { Pagination } from '@/features/github-search/ui/Pagination/Pagination';
import type { ResultsContentProps } from '@/pages/ExplorerPage/components/types';

import styles from '@/pages/ExplorerPage/ExplorerPage.module.css';

const SearchResultsList = (props: ResultsContentProps & { totalPages: number }) => {
  return (
    <>
      {props.queries.activeQuery.isFetching && (
        <p className={styles.syncStatus}>SYNCING WITH GITHUB...</p>
      )}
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
