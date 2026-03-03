import { useTheme } from "../context/ThemeContext";

export default function ThemeToggleButton() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="px-3 py-1 border rounded mb-4"
    >
      Switch to {theme === "light" ? "Dark" : "Light"} Mode
    </button>
  );
}