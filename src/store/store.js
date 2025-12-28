import { create } from "zustand";

export const useTodoStore = create((set) => ({
  inputValue: "",
  searchValue: "",
  tasks: [],
  setInputValue: (value) => set({ inputValue: value }),
  setSearchValue: (text) => set({ searchValue: text }),
  addTask: () =>
    set((state) => ({
      tasks: [
        ...state.tasks,
        { id: Date.now(), label: state.inputValue, checked: false },
      ],
      inputValue: "",
    })),

  removeTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    })),


  removeAllTasks: () =>
    set((state) => ({
      tasks: [],
    })),
}));
