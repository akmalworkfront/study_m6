import { useTodoStore } from "../../store/store";
export const Task = ({ task }) => {
 
  const removeTask = useTodoStore((state) => state.removeTask);
 
  return (
    <>
      <li className="todo__item todo-item">
        <input
          className="todo-item__checkbox"
          id="task-1"
          type="checkbox"
          checked={task.checked}
 
        />
        <label className="todo-item__label" htmlFor="task-1">
          {task.label}
        </label>
        <button
          className="todo-item__delete-button"
          aria-label="Delete"
          title="Delete"
          onClick={() => removeTask(task.id)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 5L5 15M5 5L15 15"
              stroke="#757575"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </li>
    </>
  );
};
