import React from "react";
import "../styles/todo.css";
import TaskInput from "./TaskInput";
import TaskList from "./TaskList";
import TaskFilter from "./TaskFilter";
import useTasks from "../state/useTasks";

/**
 * PUBLIC_INTERFACE
 * TodoApp is the main to-do app interface. It renders the header, task input, filter,
 * and the scrollable task list. It uses the useTasks custom hook for state.
 */
export default function TodoApp() {
  const {
    tasks,
    filteredTasks,
    filter,
    setFilter,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    clearCompleted,
    stats,
  } = useTasks();

  return (
    <div className="todo-app">
      <header className="todo-header" role="banner">
        <h1 className="todo-title" aria-label="Daily Task Manager">
          Daily Task Manager
        </h1>
        <p className="todo-subtitle">
          Stay focused. Capture tasks. Check them off.
        </p>
      </header>

      <main className="todo-main" role="main">
        <section className="todo-input-section" aria-labelledby="add-task-label">
          <h2 id="add-task-label" className="sr-only">
            Add a task
          </h2>
          <TaskInput onAdd={addTask} />
        </section>

        <section
          className="todo-controls"
          aria-label="Task controls and filters"
        >
          <TaskFilter
            current={filter}
            onChange={setFilter}
            counts={stats}
          />
        </section>

        <section className="todo-list-wrap" aria-labelledby="task-list-label">
          <h2 id="task-list-label" className="sr-only">
            Task list
          </h2>
          <TaskList
            tasks={filteredTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onUpdate={updateTask}
          />
        </section>

        {tasks.length > 0 && stats.completed > 0 && (
          <div className="todo-footer">
            <button
              className="btn subtle danger"
              onClick={clearCompleted}
              aria-label="Clear completed tasks"
            >
              Clear Completed ({stats.completed})
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
