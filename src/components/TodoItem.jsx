import { useState, memo } from "react";

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  console.log("🟣 TodoItem rendered:", todo.text);
  const handleSave = () => {
    if (!editText.trim()) return;
    onEdit(todo.id, editText);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") handleCancel();
  };

  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      {isEditing ? (
        <div className="edit-mode">
          <input
            type="text"
            className="edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
          <button className="save-btn" onClick={handleSave}>
            Save
          </button>
          <button className="cancel-btn" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      ) : (
        <>
          <label className="todo-label">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggle(todo.id)}
            />
            <span className="todo-text">{todo.text}</span>
          </label>

          <div className="item-actions">
            <button
              className="icon-btn edit-btn"
              onClick={() => {
                setEditText(todo.text);
                setIsEditing(true);
              }}
              title="Edit task"
            >
              ✏️
            </button>
            <button
              className="icon-btn delete-btn"
              onClick={() => onDelete(todo.id)}
              title="Delete task"
            >
              🗑️
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default memo(TodoItem);