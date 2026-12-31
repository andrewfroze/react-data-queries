import { useLayoutEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { selectSearchMode } from '@/app/store/selectors';
import { setSearchMode } from '@/app/store/slices/uiSlice';
import {
  getSearchMode,
  useExplorerQueries,
  useExplorerRoute,
} from '@/pages/ExplorerPage/model/useExplorerPage';
import { ExplorerSearchPanel } from '@/pages/ExplorerPage/components/ExplorerSearchPanel';
import { ExplorerResults } from '@/pages/ExplorerPage/components/ExplorerResults';

import styles from '@/pages/ExplorerPage/ExplorerPage.module.css';

export const ExplorerPageContent = () => {
  const [searchParams] = useSearchParams();
  const dispatch = useAppDispatch();
  const mode = useAppSelector(selectSearchMode);
  const route = useExplorerRoute();
  const queries = useExplorerQueries(mode, route.query, route.page);

  useLayoutEffect(() => {
    dispatch(setSearchMode(getSearchMode(searchParams)));
  }, [dispatch, searchParams]);

  return (
    <main className={styles.page}>
      <ExplorerSearchPanel isFetching={queries.activeQuery.isFetching} />
      <ExplorerResults mode={mode} query={route.query} page={route.page} queries={queries} />
    </main>
  );
};
