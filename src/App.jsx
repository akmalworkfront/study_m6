import { TaskField } from "./components/TaskField/TaskField";
import { TasksList } from "./components/TasksList/TasksList";
import { SearchField } from "./components/SearchField/SearchField";
import { useTodoStore } from "./store/store";

const App = () => {
  const { tasks } = useTodoStore((state) => state);

  const removeAllTasks = useTodoStore((state) => state.removeAllTasks);


  return (
    <div className="todo">
      <h1 className="todo__title">To Do List</h1>
      <TaskField />
      <SearchField />

      <div className="todo__info">
        <div className="todo__total-tasks">
          Total tasks: <span>{tasks.length}</span>
        </div>

        <button
          className={`todo__delete-all-button ${
            tasks.length > 0 ? "is-visible" : ""
          }`}
          type="button"
          onClick={() => removeAllTasks()}
        >
          Delete all
        </button>
      </div>
      <TasksList />
      <div className="todo__empty-message"></div>
    </div>
  );
};

export default App;
