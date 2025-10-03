import { configureStore } from '@reduxjs/toolkit';
import pollReducer from './slices/pollSlice';
import studentReducer from './slices/studentSlice';
import chatReducer from './slices/chatSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    poll: pollReducer,
    student: studentReducer,
    chat: chatReducer,
    ui: uiReducer,
  },
});

export default store;
