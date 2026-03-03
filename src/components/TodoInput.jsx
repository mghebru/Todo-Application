import { useState } from "react";
import { useTodos } from "../context/TodoContext";

export default function TodoInput() {
  const [text, setText] = useState("");
  const { addTodo } = useTodos();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text.trim());
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new todo"
        className="flex-1 p-2 border rounded"
      />
      <button type="submit" className="px-4 py-2 border rounded bg-blue-500 text-white">
        Add
      </button>
    </form>
  );
}