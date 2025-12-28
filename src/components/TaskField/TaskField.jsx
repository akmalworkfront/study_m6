import { useTodoStore } from "../../store/store";

export const TaskField = () => {
  const inputValue = useTodoStore((state) => state.inputValue);
  const setInputValue = useTodoStore((state) => state.setInputValue);
  const addTask = useTodoStore((state) => state.addTask);

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask();
  };
  return (
    <form className="todo__form" onSubmit={handleSubmit}>
      <div className="todo__field field">
        <label className="field__label" htmlFor="new-task">
          New task
        </label>
        <input
          className="field__input"
          id="new-task"
          placeholder=" "
          autoComplete="off"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
      </div>
      <button className="button" type="submit">
        Add
      </button>
    </form>
  );
};
