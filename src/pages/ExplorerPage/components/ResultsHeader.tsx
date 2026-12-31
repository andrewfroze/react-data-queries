import { Button } from '@/shared/ui/Button/Button';
import type { ResultsHeaderProps } from '@/pages/ExplorerPage/components/types';

import styles from '@/pages/ExplorerPage/ExplorerPage.module.css';

export const ResultsHeader = ({ query, isFetching, onRefresh }: ResultsHeaderProps) => (
  <div className={styles.sectionHeader}>
    <div>
      <p className={styles.eyebrow}>DATABASE RESPONSE</p>
      <h2 className={styles.sectionTitle}>SEARCH RESULTS</h2>
    </div>
    {query && (
      <Button onClick={onRefresh} disabled={isFetching}>
        {isFetching ? 'SYNCING...' : '↻ REFRESH'}
      </Button>
    )}
  </div>
);
