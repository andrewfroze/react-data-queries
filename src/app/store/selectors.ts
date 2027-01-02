import type { RootState } from './index';

export const selectConnected = (state: RootState) => state.ui.connected;
