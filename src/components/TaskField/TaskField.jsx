import { useDispatch, useSelector } from "react-redux";
import { changeInput, addTask } from "../../slice/tasksSlice";

export const TaskField = () => {
  const inputValue = useSelector((state) => state.taskField.inputValue);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addTask());
  };
  return (
    <form className="todo__form" onSubmit={handleSubmit}>
      <div className="todo__field field">
        <label className="field__label" htmlFor="new-task">
          New task {inputValue}
        </label>
        <input
          className="field__input"
          id="new-task"
          placeholder=" "
          autoComplete="off"
          value={inputValue}
          onChange={(e) => dispatch(changeInput(e.target.value))}
        />
      </div>
      <button className="button" type="submit">
        Add
      </button>
    </form>
  );
};
