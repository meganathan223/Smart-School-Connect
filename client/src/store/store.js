import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import homeworkReducer from "../features/homework/homeworkSlice";
import schoolClassReducer from "../features/classes/schoolClassSlice";
import submissionReducer from "../features/submissions/submissionSlice";
import parentReducer from "../features/parent/parentSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    homework: homeworkReducer,
    classes: schoolClassReducer,
    submissions: submissionReducer,
    parent: parentReducer,
  },
});

export default store;
