import { createAsyncThunk } from "@reduxjs/toolkit";

import * as homeworkApi from "../../services/api/homeworkApi";

// Create homework
export const createHomeworkThunk = createAsyncThunk(
  "homework/createHomework",
  async (homeworkData, { rejectWithValue }) => {
    try {
      return await homeworkApi.createHomework(homeworkData);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to create homework",
      );
    }
  },
);

// Fetch teacher homework
export const fetchTeacherHomework = createAsyncThunk(
  "homework/fetchTeacherHomework",
  async (_, { rejectWithValue }) => {
    try {
      return await homeworkApi.getTeacherHomework();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to fetch homework",
      );
    }
  },
);

// Fetch student homework
export const fetchStudentHomework = createAsyncThunk(
  "homework/fetchStudentHomework",
  async (_, { rejectWithValue }) => {
    try {
      return await homeworkApi.getStudentHomework();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to fetch homework",
      );
    }
  },
);
