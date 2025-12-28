import { useDispatch, useSelector } from "react-redux";
import { changeSearch } from "../../slice/tasksSlice";

export const SearchField = () => {
  const searchValue = useSelector((state) => state.taskField.searchValue);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(changeSearch());
  };
  return (
    <form className="todo__form" onSubmit={handleSubmit}>
      <div className="todo__field field">
        <label className="field__label" htmlFor="search-task">
          Search task
        </label>
        <input
          className="field__input"
          id="search-task"
          placeholder=" "
          autoComplete="off"
          type="search"
          value={searchValue}
          onChange={(e) => dispatch(changeSearch(e.target.value))}
        />
      </div>
    </form>
  );
};
