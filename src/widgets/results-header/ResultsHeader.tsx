import { Button } from '@/shared/ui/Button/Button.tsx';
import type { ResultsHeaderProps } from '@/pages/ExplorerPage/components/types.ts';

import styles from '@/widgets/results-header/ResultsHeader.module.css';
import { Loader } from '@/shared/ui/Loader/Loader.tsx';

export const ResultsHeader = ({
  title,
  isFetching,
  isRefreshable,
  onRefresh,
}: ResultsHeaderProps) => (
  <div className={styles.sectionHeader}>
    <div>
      <p className={styles.eyebrow}>DATABASE RESPONSE</p>
      <h2 className={styles.sectionTitle}>{title}</h2>
    </div>
    {isRefreshable && (
      <Button onClick={onRefresh} disabled={isFetching}>
        {isFetching ? <Loader message="SYNCING" /> : '↻ REFRESH'}
      </Button>
    )}
  </div>
);
