import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  role: null, // 'teacher' or 'student'
  isLoading: false,
  error: null,
  isConnected: false,
  showNameModal: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setRole: (state, action) => {
      state.role = action.payload;
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setConnected: (state, action) => {
      state.isConnected = action.payload;
    },
    setShowNameModal: (state, action) => {
      state.showNameModal = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    resetUI: (state) => {
      state.role = null;
      state.isLoading = false;
      state.error = null;
      state.isConnected = false;
      state.showNameModal = false;
    },
  },
});

export const {
  setRole,
  setLoading,
  setError,
  setConnected,
  setShowNameModal,
  clearError,
  resetUI,
} = uiSlice.actions;

export default uiSlice.reducer;
