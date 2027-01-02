import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Repository } from './models/Repository';
import type { PublicUser, SimpleUser } from './models/User';
import type { SearchResponse } from './models/SearchResponse.ts';

export interface RepositoryQueryArgs {
  owner: string;
  repo: string;
}

export interface SearchQueryArgs {
  query: string;
  page: number;
  perPage: number;
}

export const githubApi = createApi({
  reducerPath: 'githubApi',

  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_GITHUB_API_URL,
  }),

  keepUnusedDataFor: Number(import.meta.env.VITE_CACHE_TIMEOUT) || 60,
  refetchOnMountOrArgChange: Number(import.meta.env.VITE_REFETCH_TIMEOUT) || 180,

  endpoints: (builder) => ({
    getUser: builder.query<PublicUser, string>({
      query: (username: string) => `/users/${username}`,
    }),

    getRepos: builder.query<Repository[], { username: string; page: number; perPage: number }>({
      query: ({ username, page, perPage }) =>
        `/users/${username}/repos?page=${page}&per_page=${perPage}`,
    }),

    getRepository: builder.query<Repository, RepositoryQueryArgs>({
      query: ({ owner, repo }) => `/repos/${owner}/${repo}`,
    }),

    searchUsers: builder.query<SearchResponse<SimpleUser>, SearchQueryArgs>({
      query: (searchQuery) => ({
        url: '/search/users',
        params: { q: searchQuery.query, page: searchQuery.page, per_page: searchQuery.perPage },
      }),
    }),

    searchRepositories: builder.query<SearchResponse<Repository>, SearchQueryArgs>({
      query: (searchQuery) => ({
        url: '/search/repositories',
        params: { q: searchQuery.query, page: searchQuery.page, per_page: searchQuery.perPage },
      }),
    }),
  }),
});
