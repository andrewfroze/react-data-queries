import { SearchModeTabs } from '@/features/github-search/ui/SearchModeTabs/SearchModeTabs.tsx';
import { SearchBar } from '@/features/github-search/ui/SearchBar/SearchBar.tsx';
import type { ExplorerSearchPanelProps } from '@/pages/ExplorerPage/components/types';
import styles from '@/pages/ExplorerPage/ExplorerPage.module.css';

export const ExplorerSearchPanel = ({ isFetching }: ExplorerSearchPanelProps) => {
  return (
    <section className={styles.searchPanel}>
      <SearchModeTabs />
      <SearchBar isLoading={isFetching} />
      <p className={styles.searchHint}>ENTER QUERY TO INITIALIZE SEARCH_</p>
    </section>
  );
};
