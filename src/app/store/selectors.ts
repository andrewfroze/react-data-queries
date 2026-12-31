import type { RootState } from './index';

export const selectSearchMode = (state: RootState) => state.ui.searchMode;
export const selectConnected = (state: RootState) => state.ui.connected;
