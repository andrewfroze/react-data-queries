import type { SearchMode } from '@/features/github-search/model/types';
import type { useExplorerQueries } from '@/pages/ExplorerPage/model/useExplorerPage';

export interface ExplorerSearchPanelProps {
  isFetching: boolean;
}

export interface ExplorerQueries {
  repositoryQuery: ReturnType<typeof useExplorerQueries>['repositoryQuery'];
  userQuery: ReturnType<typeof useExplorerQueries>['userQuery'];
  activeQuery: ReturnType<typeof useExplorerQueries>['activeQuery'];
  repositories: ReturnType<typeof useExplorerQueries>['repositories'];
  users: ReturnType<typeof useExplorerQueries>['users'];
  totalPages: number;
}

export interface ExplorerResultsProps {
  mode: SearchMode;
  query: string;
  page: number;
  queries: ExplorerQueries;
}

export interface ResultsHeaderProps {
  title: string;
  isRefreshable: boolean;
  isFetching: boolean;
  onRefresh: () => void;
}

export interface ResultsContentProps extends ExplorerResultsProps {
  onRefresh: () => void;
}
