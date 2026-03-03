import React from "react";
import { TodoProvider } from "./context/TodoContext";
import { FilterProvider } from "./context/FilterContext";
import { ThemeProvider, useTheme } from "./context/ThemeContext";

import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import FilterButtons from "./components/FilterButtons";
import ThemeToggleButton from "./components/ThemeToggleButton";

import './App.css'

function AppContent() {
  const { theme } = useTheme();

  return (
    <div >
    <div 
      className={`min-h-screen p-6 flex flex-col items-center ${theme === "light" ? "bg-white text-black" : "bg-black text-white"
        }`}
    >
      <svg width={50} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width=".5" stroke="currentColor" class="size-20">
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
      </svg>
      <h1 className="text-2xl font-bold mb-6">Todo App</h1>
      <ThemeToggleButton />
      <TodoInput />
      <FilterButtons />
      <TodoList />
    </div>
    </div>
  );
}

function App() {


  // const [todos, setTodos] = useState([
  //   {
  //     id: self.crypto.randomUUID(), // method to create unique id for each todo item
  //     title: "Some task",  // string
  //     isCompleted: false // boolean
  //   },
  //   {
  //     title: "Some other task",
  //     id: self.crypto.randomUUID(),
  //     is_completed: true,
  //   },
  //   { title: "last task", 
  //     id: self.crypto.randomUUID(),
  //      is_completed: false },
  // ]);

  return (
    <>
      <ThemeProvider>
        <TodoProvider>
          <FilterProvider>
            <AppContent />
          </FilterProvider>
        </TodoProvider>
      </ThemeProvider>
    </>
  )
}

export default App
