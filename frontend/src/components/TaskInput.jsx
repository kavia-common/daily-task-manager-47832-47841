import React, { useState } from "react";

/**
 * PUBLIC_INTERFACE
 * TaskInput provides an input field and button to add a new task.
 */
export default function TaskInput({ onAdd }) {
  const [value, setValue] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setValue("");
  };

  return (
    <form className="task-input" onSubmit={submit}>
      <label htmlFor="task-new" className="sr-only">
        Task title
      </label>
      <input
        id="task-new"
        name="task"
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="What do you need to do?"
        aria-label="New task title"
      />
      <button className="btn primary" type="submit" aria-label="Add task">
        Add
      </button>
    </form>
  );
}
