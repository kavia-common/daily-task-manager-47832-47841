import React from "react";

/**
 * PUBLIC_INTERFACE
 * TaskFilter renders filter buttons and shows counts.
 */
export default function TaskFilter({ current, onChange, counts }) {
  const options = [
    { key: "all", label: `All (${counts.all})` },
    { key: "active", label: `Active (${counts.active})` },
    { key: "completed", label: `Completed (${counts.completed})` },
  ];

  return (
    <div className="task-filter" role="tablist" aria-label="Task filter">
      {options.map((o) => (
        <button
          key={o.key}
          role="tab"
          aria-selected={current === o.key}
          className={`chip ${current === o.key ? "active" : ""}`}
          onClick={() => onChange(o.key)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
