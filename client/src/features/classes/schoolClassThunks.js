import { createAsyncThunk } from "@reduxjs/toolkit";
import * as schoolClassApi from "../../services/api/schoolClassApi";

// Fetch teacher's assigned classes
export const fetchTeacherClasses = createAsyncThunk(
  "classes/fetchTeacherClasses",

  async (_, { rejectWithValue }) => {
    try {
      return await schoolClassApi.getTeacherClasses();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to fetch classes",
      );
    }
  },
);
