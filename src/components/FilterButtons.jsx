import { useFilter } from "../context/FilterContext";

export default function FilterButtons() {
  const { filter, setFilter } = useFilter();
  const filters = ["all", "active", "completed"];

  return (
    <div className="flex gap-2 mb-4">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={`px-3 py-1 border rounded ${
            filter === f ? "bg-blue-500 text-white" : ""
          }`}
        >
          {f.charAt(0).toUpperCase() + f.slice(1)}
        </button>
      ))}
    </div>
  );
}