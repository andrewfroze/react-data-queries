import { useExplorerQueries, useExplorerRoute } from '@/pages/ExplorerPage/model/useExplorerPage';
import { ExplorerSearchPanel } from '@/pages/ExplorerPage/components/ExplorerSearchPanel';
import { ExplorerResults } from '@/pages/ExplorerPage/components/ExplorerResults';

import styles from '@/pages/ExplorerPage/ExplorerPage.module.css';

export const ExplorerPageContent = () => {
  const route = useExplorerRoute();
  const queries = useExplorerQueries(route.mode, route.query, route.page);

  return (
    <main className={styles.page}>
      <ExplorerSearchPanel isFetching={queries.activeQuery.isFetching} />
      <ExplorerResults mode={route.mode} query={route.query} page={route.page} queries={queries} />
    </main>
  );
};
