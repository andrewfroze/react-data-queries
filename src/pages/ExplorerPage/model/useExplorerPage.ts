import { useSearchParams } from 'react-router-dom';
import type { SearchMode } from '@/features/github-search/model/types';
import { githubApi } from '@/features/github/githubApi';

export const PER_PAGE = 10;

export const getPage = (searchParams: URLSearchParams) => {
  const rawPage = Number(searchParams.get('page'));
  return Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;
};

export const getSearchMode = (searchParams: URLSearchParams): SearchMode =>
  searchParams.get('type') === 'users' ? 'users' : 'repositories';

export const useExplorerRoute = () => {
  const [searchParams] = useSearchParams();

  return {
    query: searchParams.get('q') ?? '',
    page: getPage(searchParams),
    mode: getSearchMode(searchParams),
  };
};

export const useExplorerQueries = (mode: SearchMode, query: string, page: number) => {
  const args = { query, page, perPage: PER_PAGE };
  const repositoryQuery = githubApi.useSearchRepositoriesQuery(args, {
    skip: mode !== 'repositories' || !query,
  });
  const userQuery = githubApi.useSearchUsersQuery(args, {
    skip: mode !== 'users' || !query,
  });
  const activeQuery = mode === 'repositories' ? repositoryQuery : userQuery;

  return {
    repositoryQuery,
    userQuery,
    activeQuery,
    repositories: repositoryQuery.data?.items ?? [],
    users: userQuery.data?.items ?? [],
    totalPages: Math.ceil(Math.min(activeQuery.data?.total_count ?? 0, 1000) / PER_PAGE),
  };
};
