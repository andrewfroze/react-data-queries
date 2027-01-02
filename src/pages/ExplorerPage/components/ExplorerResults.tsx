import { ResultsHeader } from '@/widgets/results-header/ResultsHeader.tsx';
import { ResultsContent } from '@/pages/ExplorerPage/components/ResultsContent';
import type { ExplorerResultsProps } from '@/pages/ExplorerPage/components/types';

import styles from '@/pages/ExplorerPage/ExplorerPage.module.css';

export const ExplorerResults = (props: ExplorerResultsProps) => {
  const handleRefresh = () => props.queries.activeQuery.refetch();

  return (
    <section className={styles.resultsSection}>
      <ResultsHeader
        title="SEARCH RESULTS"
        isRefreshable={!!props.query}
        isFetching={props.queries.activeQuery.isFetching}
        onRefresh={handleRefresh}
      />
      <ResultsContent {...props} onRefresh={handleRefresh} />
    </section>
  );
};
