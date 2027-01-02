import { createSlice } from '@reduxjs/toolkit';

interface UiState {
  connected: boolean;
}

const initialState: UiState = {
  connected: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    connect: (state) => {
      state.connected = true;
    },
  },
});

export const { connect } = uiSlice.actions;
export const uiReducer = uiSlice.reducer;
