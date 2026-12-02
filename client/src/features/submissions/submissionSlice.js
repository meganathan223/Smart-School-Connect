import { createSlice } from "@reduxjs/toolkit";

import {
  createSubmissionThunk,
  fetchStudentSubmissions,
  fetchTeacherSubmissions,
  reviewSubmissionThunk,
} from "./submissionThunks";

const initialState = {
  submissions: [],
  teacherSubmissions: [],

  fetchLoading: false,
  teacherFetchLoading: false,
  createLoading: false,
  reviewLoading: false,

  error: null,
};

const submissionSlice = createSlice({
  name: "submissions",
  initialState,

  reducers: {
    clearSubmissionError: (state) => {
      state.error = null;
    },

    clearSubmissions: (state) => {
      state.submissions = [];
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // Create submission
      .addCase(createSubmissionThunk.pending, (state) => {
        state.createLoading = true;
        state.error = null;
      })
      .addCase(createSubmissionThunk.fulfilled, (state, action) => {
        state.createLoading = false;
        state.submissions.unshift(action.payload.data.submission);
      })
      .addCase(createSubmissionThunk.rejected, (state, action) => {
        state.createLoading = false;
        state.error = action.payload;
      })

      // Fetch student submissions
      .addCase(fetchStudentSubmissions.pending, (state) => {
        state.fetchLoading = true;
        state.error = null;
      })
      .addCase(fetchStudentSubmissions.fulfilled, (state, action) => {
        state.fetchLoading = false;
        state.submissions = action.payload.data.submissions;
      })
      .addCase(fetchStudentSubmissions.rejected, (state, action) => {
        state.fetchLoading = false;
        state.error = action.payload;
      })
      // Fetch teacher submissions
      .addCase(fetchTeacherSubmissions.pending, (state) => {
        state.teacherFetchLoading = true;
        state.error = null;
      })
      .addCase(fetchTeacherSubmissions.fulfilled, (state, action) => {
        state.teacherFetchLoading = false;
        state.teacherSubmissions = action.payload.data.submissions;
      })
      .addCase(fetchTeacherSubmissions.rejected, (state, action) => {
        state.teacherFetchLoading = false;
        state.error = action.payload;
      })

      // Review student submission
      .addCase(reviewSubmissionThunk.pending, (state) => {
        state.reviewLoading = true;
        state.error = null;
      })
      .addCase(reviewSubmissionThunk.fulfilled, (state) => {
        state.reviewLoading = false;
      })
      .addCase(reviewSubmissionThunk.rejected, (state, action) => {
        state.reviewLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSubmissionError, clearSubmissions } =
  submissionSlice.actions;

export default submissionSlice.reducer;
