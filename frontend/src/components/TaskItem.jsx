import React, { useEffect, useRef, useState } from "react";

/**
 * PUBLIC_INTERFACE
 * TaskItem shows a single task with completion toggle, edit, and delete actions.
 */
export default function TaskItem({ task, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const startEdit = () => {
    setDraft(task.title);
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setDraft(task.title);
    setIsEditing(false);
  };

  const saveEdit = () => {
    const v = draft.trim();
    if (v && v !== task.title) {
      onUpdate(v);
    }
    setIsEditing(false);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveEdit();
    } else if (e.key === "Escape") {
      e.preventDefault();
      cancelEdit();
    }
  };

  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      <div className="left">
        <input
          id={`toggle-${task.id}`}
          type="checkbox"
          checked={!!task.completed}
          onChange={onToggle}
          aria-label={`Mark "${task.title}" as ${
            task.completed ? "active" : "completed"
          }`}
        />
      </div>

      <div className="content">
        {!isEditing ? (
          <label
            htmlFor={`toggle-${task.id}`}
            className="task-title"
            onDoubleClick={startEdit}
            title="Double-click to edit"
          >
            {task.title}
          </label>
        ) : (
          <input
            ref={inputRef}
            className="edit-input"
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={onKeyDown}
            aria-label={`Edit task ${task.title}`}
          />
        )}
        <div className="meta">
          <span className={`status-dot ${task.completed ? "green" : "amber"}`} />
          <span className="status-text">
            {task.completed ? "Completed" : "Active"}
          </span>
        </div>
      </div>

      <div className="actions">
        {!isEditing ? (
          <>
            <button
              className="icon-btn"
              onClick={startEdit}
              aria-label={`Edit task ${task.title}`}
              title="Edit"
            >
              ✏️
            </button>
            <button
              className="icon-btn danger"
              onClick={onDelete}
              aria-label={`Delete task ${task.title}`}
              title="Delete"
            >
              🗑️
            </button>
          </>
        ) : (
          <>
            <button
              className="icon-btn"
              onClick={saveEdit}
              aria-label="Save edit"
              title="Save"
            >
              ✅
            </button>
            <button
              className="icon-btn"
              onClick={cancelEdit}
              aria-label="Cancel edit"
              title="Cancel"
            >
              ↩️
            </button>
          </>
        )}
      </div>
    </li>
  );
}
