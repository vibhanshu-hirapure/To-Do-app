// import { useState, useEffect, useCallback, useMemo, useDeferredValue } from "react";
// import TodoForm from "./components/TodoForm";
// import TodoList from "./components/TodoList";
// import "./App.css";

// function App() {
//   const [todos, setTodos] = useState(() => {
//     try {
//       const saved = localStorage.getItem("react-todos");
//       return saved ? JSON.parse(saved) : [];
//     } catch {
//       return [];
//     }
//   });

//   const [searchTerm, setSearchTerm] = useState("");
//   const [filter, setFilter] = useState("all"); // 'all' | 'completed' | 'pending'

//   // Typing smooth rakhne ke liye deferred search value
//   const deferredSearch = useDeferredValue(searchTerm);

//   // Safe LocalStorage sync
//   useEffect(() => {
//     try {
//       localStorage.setItem("react-todos", JSON.stringify(todos));
//     } catch (error) {
//       console.error("LocalStorage save failed:", error);
//     }
//   }, [todos]);

//   // Memoized CRUD handlers (functional updates ke saath)
//   const addTodo = useCallback((text) => {
//     const newTodo = {
//       id: crypto.randomUUID(),
//       text: text.trim(),
//       completed: false,
//     };
//     setTodos((prev) => [newTodo, ...prev]);
//   }, []);

//   const deleteTodo = useCallback((id) => {
//     setTodos((prev) => prev.filter((todo) => todo.id !== id));
//   }, []);

//   const toggleComplete = useCallback((id) => {
//     setTodos((prev) =>
//       prev.map((todo) =>
//         todo.id === id ? { ...todo, completed: !todo.completed } : todo
//       )
//     );
//   }, []);

//   const editTodo = useCallback((id, newText) => {
//     setTodos((prev) =>
//       prev.map((todo) =>
//         todo.id === id ? { ...todo, text: newText.trim() } : todo
//       )
//     );
//   }, []);

//   console.log("🟢 App rendered");
//   // Memoized Search + Filter logic
//   const filteredTodos = useMemo(() => {
//     const query = deferredSearch.toLowerCase();
//     return todos.filter((todo) => {
//       const matchesSearch = todo.text.toLowerCase().includes(query);
//       if (filter === "completed") return matchesSearch && todo.completed;
//       if (filter === "pending") return matchesSearch && !todo.completed;
//       return matchesSearch;
//     });
//   }, [todos, deferredSearch, filter]);

//   // Memoized pending count
//   const pendingCount = useMemo(
//     () => todos.filter((t) => !t.completed).length,
//     [todos]
//   );

//   return (
//     <div className="app-container">
//       <div className="todo-card">
//         <header className="todo-header">
//           <h1>📝 React Todo App</h1>
//           <p className="task-stats">
//             {pendingCount} pending / {todos.length} total
//           </p>
//         </header>

//         <TodoForm onAdd={addTodo} />

//         <div className="controls">
//           <input
//             type="text"
//             className="search-input"
//             placeholder="🔍 Search tasks..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />

//           <div className="filter-buttons">
//             {["all", "pending", "completed"].map((type) => (
//               <button
//                 key={type}
//                 className={`filter-btn ${filter === type ? "active" : ""}`}
//                 onClick={() => setFilter(type)}
//               >
//                 {type.charAt(0).toUpperCase() + type.slice(1)}
//               </button>
//             ))}
//           </div>
//         </div>

//         <TodoList
//           todos={filteredTodos}
//           onToggle={toggleComplete}
//           onDelete={deleteTodo}
//           onEdit={editTodo}
//         />
//       </div>
//     </div>
//   );
// }

// export default App;


import { useState, useEffect, useCallback, useMemo } from "react";
import TodoForm from "./components/TodoForm";
import SearchBar from "./components/SearchBar";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem("react-todos");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");

  console.log("🟢 App rendered");

  useEffect(() => {
    try {
      localStorage.setItem("react-todos", JSON.stringify(todos));
    } catch (error) {
      console.error("LocalStorage save failed:", error);
    }
  }, [todos]);

  const addTodo = useCallback((text) => {
    const newTodo = {
      id: crypto.randomUUID(),
      text: text.trim(),
      completed: false,
    };
    setTodos((prev) => [newTodo, ...prev]);
  }, []);

  const deleteTodo = useCallback((id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }, []);

  const toggleComplete = useCallback((id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, []);

  const editTodo = useCallback((id, newText) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: newText.trim() } : todo
      )
    );
  }, []);

  const filteredTodos = useMemo(() => {
    const query = searchTerm.toLowerCase();
    return todos.filter((todo) => {
      const matchesSearch = todo.text.toLowerCase().includes(query);
      if (filter === "completed") return matchesSearch && todo.completed;
      if (filter === "pending") return matchesSearch && !todo.completed;
      return matchesSearch;
    });
  }, [todos, searchTerm, filter]);

  const pendingCount = useMemo(
    () => todos.filter((t) => !t.completed).length,
    [todos]
  );

  return (
    <div className="app-container">
      <div className="todo-card">
        <header className="todo-header">
          <h1>📝 React Todo App</h1>
          <p className="task-stats">
            {pendingCount} pending / {todos.length} total
          </p>
        </header>

        <TodoForm onAdd={addTodo} />

        <div className="controls">
          <SearchBar onSearch={setSearchTerm} />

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