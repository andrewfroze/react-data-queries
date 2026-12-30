import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Repository } from './models/Repository';
import type { PublicUser, SimpleUser } from './models/User';
import type { SearchResponse } from './models/SearchResponse.ts';

export const githubApi = createApi({
  reducerPath: 'githubApi',

  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_GITHUB_API_URL,
  }),

  keepUnusedDataFor: Number(import.meta.env.VITE_CACHE_TIMEOUT) || 60,

  endpoints: (builder) => ({
    getUser: builder.query<PublicUser, string>({
      query: (username: string) => `/users/${username}`,
    }),

    getRepos: builder.query<Repository[], string>({
      query: (username: string) => `/users/${username}/repos`,
    }),

    searchUsers: builder.query<SearchResponse<SimpleUser>, string>({
      query: (searchQuery) => ({
        url: '/search/users',
        params: { q: searchQuery },
      }),
    }),

    searchRepositories: builder.query<SearchResponse<Repository>, string>({
      query: (searchQuery) => ({
        url: '/search/repositories',
        params: { q: searchQuery },
      }),
    }),
  }),
});
