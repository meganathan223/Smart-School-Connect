import { createAsyncThunk } from "@reduxjs/toolkit";
import * as parentApi from "../../services/api/parentApi";

// Fetch children linked to the parent
export const fetchParentChildren = createAsyncThunk(
  "parent/fetchChildren",
  async (_, { rejectWithValue }) => {
    try {
      return await parentApi.getParentChildren();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to fetch children",
      );
    }
  },
);

// Fetch selected child's homework
export const fetchChildHomework = createAsyncThunk(
  "parent/fetchChildHomework",
  async (studentId, { rejectWithValue }) => {
    try {
      return await parentApi.getChildHomework(studentId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to fetch child homework",
      );
    }
  },
);
