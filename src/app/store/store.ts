import { configureStore } from '@reduxjs/toolkit';
import { githubApi } from '@/features/github/githubApi.ts';
import { uiReducer } from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    [githubApi.reducerPath]: githubApi.reducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(githubApi.middleware),
});
