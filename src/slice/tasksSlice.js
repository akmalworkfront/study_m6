import { createSlice } from "@reduxjs/toolkit";

export const tasksSlice = createSlice({
  name: "tasks",
  initialState: {
    inputValue: "",
    searchValue: "",
    tasks: [],
  },
  reducers: {
    changeInput: (state, action) => {
      state.inputValue = action.payload;
    },
    addTask: (state) => {
      state.tasks.push({
        id: Date.now(),
        label: state.inputValue,
        checked: false,
      });
      state.inputValue = "";
    },
    removeTask: (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    },
    removeAllTasks: (state) => {
      state.tasks = [];
    },
    changeSearch: (state, action) => {
      state.searchValue = action.payload;
    },

    checkedTask: (state, action) => {
      const task = state.tasks.find((task) => task.id === action.payload);

      if (task) {
        task.checked = !task.checked;
      }
    },
  },
});

export const {
  changeInput,
  addTask,
  removeTask,
  removeAllTasks,
  changeSearch,
  checkedTask
} = tasksSlice.actions;
export default tasksSlice.reducer;
