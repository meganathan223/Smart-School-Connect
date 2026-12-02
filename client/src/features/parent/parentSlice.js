import { createSlice } from "@reduxjs/toolkit";

import { fetchParentChildren, fetchChildHomework } from "./parentThunks";

const initialState = {
  children: [],
  homework: [],
  selectedChild: null,

  childrenLoading: false,
  homeworkLoading: false,

  error: null,
};

const parentSlice = createSlice({
  name: "parent",
  initialState,

  reducers: {
    // Store the selected child
    setSelectedChild: (state, action) => {
      state.selectedChild = action.payload;
    },

    clearParentError: (state) => {
      state.error = null;
    },

    clearParentData: (state) => {
      state.children = [];
      state.homework = [];
      state.selectedChild = null;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // Fetch children
      .addCase(fetchParentChildren.pending, (state) => {
        state.childrenLoading = true;
        state.error = null;
      })
      .addCase(fetchParentChildren.fulfilled, (state, action) => {
        state.childrenLoading = false;
        state.children = action.payload.data.children;
      })
      .addCase(fetchParentChildren.rejected, (state, action) => {
        state.childrenLoading = false;
        state.error = action.payload;
      })

      // Fetch selected child's homework
      .addCase(fetchChildHomework.pending, (state) => {
        state.homeworkLoading = true;
        state.error = null;
        state.homework = [];
      })
      .addCase(fetchChildHomework.fulfilled, (state, action) => {
        state.homeworkLoading = false;
        state.homework = action.payload.data.homework;
      })
      .addCase(fetchChildHomework.rejected, (state, action) => {
        state.homeworkLoading = false;
        state.error = action.payload;
      });
  },
});

export const { setSelectedChild, clearParentError, clearParentData } =
  parentSlice.actions;

export default parentSlice.reducer;
