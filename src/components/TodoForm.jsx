// import { useState } from "react";

// function TodoForm({ onAdd }) {
//   const [input, setInput] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!input.trim()) return;
//     onAdd(input);
//     setInput("");
//   };
//   console.log("🟡 TodoForm rendered");
//   return (
//     <form className="todo-form" onSubmit={handleSubmit}>
//       <input
//         type="text"
//         className="todo-input"
//         placeholder="Naya task likhein..."
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//       />
//       <button type="submit" className="add-btn">
//         ➕ Add
//       </button>
//     </form>
//   );
// }

// export default TodoForm;


import { useRef, memo } from "react";

function TodoForm({ onAdd }) {
  const inputRef = useRef(null);

  console.log("🟡 TodoForm rendered");

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = inputRef.current.value;
    if (!value.trim()) return;

    onAdd(value);
    inputRef.current.value = ""; // Submit ke baad input clear karne ke liye
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        ref={inputRef}
        className="todo-input"
        placeholder="Naya task likhein..."
      />
      <button type="submit" className="add-btn">
        ➕ Add
      </button>
    </form>
  );
}

export default memo(TodoForm);