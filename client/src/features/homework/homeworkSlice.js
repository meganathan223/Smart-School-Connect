import { createSlice } from "@reduxjs/toolkit";

import {
  createHomeworkThunk,
  fetchTeacherHomework,
  fetchStudentHomework,
} from "./homeworkThunks";

// Initial homework state
const initialState = {
  homework: [],

  // Loading states for individual operations
  fetchLoading: false,
  createLoading: false,

  error: null,
};
const homeworkSlice = createSlice({
  name: "homework",
  initialState,

  reducers: {
    // Clear homework error
    clearHomeworkError: (state) => {
      state.error = null;
    },

    // Clear homework data when needed
    clearHomework: (state) => {
      state.homework = [];
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // Create homework
      .addCase(createHomeworkThunk.pending, (state) => {
        state.createLoading = true;
        state.error = null;
      })
      .addCase(createHomeworkThunk.fulfilled, (state, action) => {
        state.createLoading = false;
        state.homework.unshift(action.payload.data.homework);
      })
      .addCase(createHomeworkThunk.rejected, (state, action) => {
        state.createLoading = false;
        state.error = action.payload;
      })

      // Fetch teacher homework
      .addCase(fetchTeacherHomework.pending, (state) => {
        state.fetchLoading = true;
        state.error = null;
      })
      .addCase(fetchTeacherHomework.fulfilled, (state, action) => {
        state.fetchLoading = false;
        state.homework = action.payload.data.homework;
      })
      .addCase(fetchTeacherHomework.rejected, (state, action) => {
        state.fetchLoading = false;
        state.error = action.payload;
      })

      // Fetch student homework
      .addCase(fetchStudentHomework.pending, (state) => {
        state.fetchLoading = true;
        state.error = null;
      })
      .addCase(fetchStudentHomework.fulfilled, (state, action) => {
        state.fetchLoading = false;
        state.homework = action.payload.data.homework;
      })
      .addCase(fetchStudentHomework.rejected, (state, action) => {
        state.fetchLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearHomeworkError, clearHomework } = homeworkSlice.actions;

export default homeworkSlice.reducer;
