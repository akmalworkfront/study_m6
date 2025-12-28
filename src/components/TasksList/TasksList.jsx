import { useTodoStore } from "../../store/store";
import { Task } from "../Task/Task";

export const TasksList = () => {
  const tasks = useTodoStore((state) => state.tasks);
  const searchValue = useTodoStore((state) => state.searchValue);

  const filteredTasks = tasks.filter((task) =>
    task.label.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <ul className="todo__list">
      {filteredTasks.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </ul>
  );
};
