import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentPoll: null,
  pastPolls: [],
  isPollActive: false,
  pollResults: [],
  totalVotes: 0,
  timeRemaining: 0,
  pollTimer: null,
};

const pollSlice = createSlice({
  name: 'poll',
  initialState,
  reducers: {
    setCurrentPoll: (state, action) => {
      state.currentPoll = action.payload;
      state.isPollActive = action.payload && !action.payload.isClosed;
      if (action.payload) {
        state.pollResults = action.payload.results || [];
        state.totalVotes = action.payload.results?.reduce((sum, result) => sum + result.votes, 0) || 0;
      }
    },
    updatePollResults: (state, action) => {
      state.pollResults = action.payload.results;
      state.totalVotes = action.payload.totalVotes;
    },
    closePoll: (state, action) => {
      if (state.currentPoll && state.currentPoll.id === action.payload.pollId) {
        state.currentPoll.isClosed = true;
        state.currentPoll.isActive = false;
        state.isPollActive = false;
        state.pollResults = action.payload.results;
        state.totalVotes = action.payload.totalVotes;
        
        // Move to past polls
        state.pastPolls.unshift(state.currentPoll);
        state.currentPoll = null;
      }
    },
    setTimeRemaining: (state, action) => {
      state.timeRemaining = action.payload;
    },
    setPollTimer: (state, action) => {
      state.pollTimer = action.payload;
    },
    clearPollTimer: (state) => {
      if (state.pollTimer) {
        clearInterval(state.pollTimer);
        state.pollTimer = null;
      }
    },
    resetPoll: (state) => {
      state.currentPoll = null;
      state.isPollActive = false;
      state.pollResults = [];
      state.totalVotes = 0;
      state.timeRemaining = 0;
      if (state.pollTimer) {
        clearInterval(state.pollTimer);
        state.pollTimer = null;
      }
    },
  },
});

export const {
  setCurrentPoll,
  updatePollResults,
  closePoll,
  setTimeRemaining,
  setPollTimer,
  clearPollTimer,
  resetPoll,
} = pollSlice.actions;

export default pollSlice.reducer;
