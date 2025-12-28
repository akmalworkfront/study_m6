import { useTodoStore } from "../../store/store";

export const SearchField = () => {
  const searchValue = useTodoStore((state) => state.searchValue);
  const setSearchValue = useTodoStore((state) => state.setSearchValue);

  const handleSubmit = (e) => {
    e.preventDefault();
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
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </div>
    </form>
  );
};
