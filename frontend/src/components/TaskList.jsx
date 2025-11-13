import React from "react";
import TaskItem from "./TaskItem";

/**
 * PUBLIC_INTERFACE
 * TaskList renders a list of TaskItem components.
 */
export default function TaskList({ tasks, onToggle, onDelete, onUpdate }) {
  if (!tasks || tasks.length === 0) {
    return (
      <div className="empty-state" role="status" aria-live="polite">
        No tasks yet. Add one above to get started.
      </div>
    );
  }

  return (
    <ul className="task-list" role="list">
      {tasks.map((t) => (
        <TaskItem
          key={t.id}
          task={t}
          onToggle={() => onToggle(t.id)}
          onDelete={() => onDelete(t.id)}
          onUpdate={(title) => onUpdate(t.id, { title })}
        />
      ))}
    </ul>
  );
}
