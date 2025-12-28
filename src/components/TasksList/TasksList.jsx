import { useSelector } from "react-redux";
import { Task } from "../Task/Task";

export const TasksList = () => {
  const { tasks, searchValue } = useSelector((state) => state.taskField);

  const filteredTasks = tasks?.filter((task) =>
    task.label.toLowerCase().includes(searchValue?.toLowerCase() || "")
  );

  return (
    <ul className="todo__list">
      {filteredTasks?.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </ul>
  );
};
