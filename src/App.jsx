import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  // LocalStorage se initial tasks load karna
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem("react-todos");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all"); // 'all' | 'completed' | 'pending'

  // Jab bhi todos update hon, LocalStorage mein save karo
  useEffect(() => {
    localStorage.setItem("react-todos", JSON.stringify(todos));
  }, [todos]);

  // Add Task
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
    };
    setTodos([newTodo, ...todos]);
  };

  // Delete Task
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Toggle Complete
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Edit Task
  const editTodo = (id, newText) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText.trim() } : todo
      )
    );
  };

  // Search + Filter logic
  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.text
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    if (filter === "completed") return matchesSearch && todo.completed;
    if (filter === "pending") return matchesSearch && !todo.completed;
    return matchesSearch;
  });

  const pendingCount = todos.filter((t) => !t.completed).length;

  return (
    <div className="app-container">
      <div className="todo-card">
        <header className="todo-header">
          <h1>📝 React Todo App</h1>
          <p className="task-stats">
            {pendingCount} pending / {todos.length} total
          </p>
        </header>

        {/* Add Task Form */}
        <TodoForm onAdd={addTodo} />

        {/* Search & Filter Controls */}
        <div className="controls">
          <input
            type="text"
            className="search-input"
            placeholder="🔍 Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <div className="filter-buttons">
            {["all", "pending", "completed"].map((type) => (
              <button
                key={type}
                className={`filter-btn ${filter === type ? "active" : ""}`}
                onClick={() => setFilter(type)}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Task List */}
        <TodoList
          todos={filteredTodos}
          onToggle={toggleComplete}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />
      </div>
    </div>
  );
}

export default App;