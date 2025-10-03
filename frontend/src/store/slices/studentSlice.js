import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  students: [],
  currentStudent: null,
  hasVoted: false,
  vote: null,
  isNameEntered: false,
};

const studentSlice = createSlice({
  name: 'student',
  initialState,
  reducers: {
    setStudents: (state, action) => {
      state.students = action.payload;
    },
    addStudent: (state, action) => {
      state.students.push(action.payload);
    },
    removeStudent: (state, action) => {
      state.students = state.students.filter(student => student.id !== action.payload);
    },
    setCurrentStudent: (state, action) => {
      state.currentStudent = action.payload;
      state.isNameEntered = true;
    },
    setVote: (state, action) => {
      state.hasVoted = true;
      state.vote = action.payload;
    },
    resetVote: (state) => {
      state.hasVoted = false;
      state.vote = null;
    },
    resetStudent: (state) => {
      state.currentStudent = null;
      state.hasVoted = false;
      state.vote = null;
      state.isNameEntered = false;
    },
  },
});

export const {
  setStudents,
  addStudent,
  removeStudent,
  setCurrentStudent,
  setVote,
  resetVote,
  resetStudent,
} = studentSlice.actions;

export default studentSlice.reducer;
