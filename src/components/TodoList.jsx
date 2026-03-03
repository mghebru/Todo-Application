import { useTodos } from "../context/TodoContext";
import { useFilter } from "../context/FilterContext";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { todos, clearCompleted } = useTodos();
  const { filter } = useFilter();

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div className="m-5 p-5 w-100 border rounded-lg">
      <ul className="">
        {filteredTodos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>

      <button
        onClick={clearCompleted}
        className="mt-5 px-5 py-1 border rounded bg-red-500 text-white"
      >
        Clear Completed
      </button>
    </div>
  );
}