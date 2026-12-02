import { createSlice } from "@reduxjs/toolkit";
import { fetchTeacherClasses } from "./schoolClassThunks";

const initialState = {
  classes: [],
  loading: false,
  error: null,
};

const schoolClassSlice = createSlice({
  name: "classes",
  initialState,

  reducers: {
    clearClasses: (state) => {
      state.classes = [];
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // API request started
      .addCase(fetchTeacherClasses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // Classes fetched successfully
      .addCase(fetchTeacherClasses.fulfilled, (state, action) => {
        state.loading = false;
        state.classes = action.payload.data.classes;
      })

      // API request failed
      .addCase(fetchTeacherClasses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearClasses } = schoolClassSlice.actions;

export default schoolClassSlice.reducer;
