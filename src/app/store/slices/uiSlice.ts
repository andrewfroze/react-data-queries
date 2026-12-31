import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { SearchMode } from '@/features/github-search/model/types';

interface UiState {
  searchMode: SearchMode;
  connected: boolean;
}

const initialState: UiState = {
  searchMode: 'repositories',
  connected: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSearchMode: (state, action: PayloadAction<SearchMode>) => {
      state.searchMode = action.payload;
    },

    connect: (state) => {
      state.connected = true;
    },
  },
});

export const { setSearchMode, connect } = uiSlice.actions;
export const uiReducer = uiSlice.reducer;
