import { createAsyncThunk } from "@reduxjs/toolkit";
import * as submissionApi from "../../services/api/submissionApi";

// Submit homework answer
export const createSubmissionThunk = createAsyncThunk(
  "submissions/createSubmission",

  async (submissionData, { rejectWithValue }) => {
    try {
      return await submissionApi.createSubmission(submissionData);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to submit homework",
      );
    }
  },
);

// Fetch student's submissions
export const fetchStudentSubmissions = createAsyncThunk(
  "submissions/fetchStudentSubmissions",

  async (_, { rejectWithValue }) => {
    try {
      return await submissionApi.getStudentSubmissions();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to fetch submissions",
      );
    }
  },
);

// Fetch submissions belonging to the logged-in teacher
export const fetchTeacherSubmissions = createAsyncThunk(
  "submissions/fetchTeacherSubmissions",
  async (_, { rejectWithValue }) => {
    try {
      return await submissionApi.getTeacherSubmissions();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to fetch student submissions",
      );
    }
  },
);

// Review a student's homework submission
export const reviewSubmissionThunk = createAsyncThunk(
  "submissions/reviewSubmission",
  async ({ submissionId, feedback }, { rejectWithValue }) => {
    try {
      return await submissionApi.reviewSubmission(submissionId, feedback);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to review submission",
      );
    }
  },
);
