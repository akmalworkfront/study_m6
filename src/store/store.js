import { configureStore } from "@reduxjs/toolkit";
import taskFieldReducer from "../slice/tasksSlice";
export const store = configureStore({
  reducer: {
    taskField: taskFieldReducer,
  },
});
