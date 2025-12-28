import { TaskField } from "./components/TaskField/TaskField";
import { TasksList } from "./components/TasksList/TasksList";
import { useDispatch, useSelector } from "react-redux";
import { removeAllTasks } from "./slice/tasksSlice";
import { SearchField } from "./components/SearchField/SearchField";

const App = () => {
  const { tasks } = useSelector((state) => state.taskField);
  const dispatch = useDispatch();

  
  console.log(useSelector((state) => state.taskField));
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
          onClick={() => dispatch(removeAllTasks())}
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
