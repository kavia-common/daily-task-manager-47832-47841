import { useEffect, useMemo, useState } from "react";
import {
  listTasks as apiList,
  createTask as apiCreate,
  updateTask as apiUpdate,
  deleteTask as apiDelete,
} from "../services/api";

/**
 * A simple unique id generator for local tasks, prefixed to avoid collision.
 */
function uid() {
  return "t_" + Math.random().toString(36).slice(2, 9) + Date.now().toString(36);
}

/**
 * PUBLIC_INTERFACE
 * useTasks manages task state, provides CRUD operations, filtering,
 * and persists to LocalStorage when API is not configured.
 */
export default function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  // Initial load
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await apiList();
        if (mounted) setTasks(data || []);
      } catch (e) {
        // Fallback: ensure state remains usable even if API errors
        if (mounted) setTasks([]);
        // eslint-disable-next-line no-console
        console.warn("Failed to load tasks:", e);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const addTask = async (title) => {
    const payload = {
      id: uid(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const created = await apiCreate(payload);
    setTasks((prev) => [created, ...prev]);
  };

  const updateTask = async (id, updates) => {
    const existing = tasks.find((t) => t.id === id);
    if (!existing) return;
    const updated = { ...existing, ...updates, updatedAt: new Date().toISOString() };
    const saved = await apiUpdate(id, updated);
    setTasks((prev) => prev.map((t) => (t.id === id ? saved : t)));
  };

  const deleteTask = async (id) => {
    await apiDelete(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleTask = async (id) => {
    const t = tasks.find((x) => x.id === id);
    if (!t) return;
    await updateTask(id, { completed: !t.completed });
  };

  const clearCompleted = async () => {
    const completedIds = tasks.filter((t) => t.completed).map((t) => t.id);
    for (const id of completedIds) {
      await apiDelete(id);
    }
    setTasks((prev) => prev.filter((t) => !t.completed));
  };

  const filteredTasks = useMemo(() => {
    if (filter === "active") return tasks.filter((t) => !t.completed);
    if (filter === "completed") return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  const stats = useMemo(() => {
    const all = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const active = all - completed;
    return { all, active, completed };
  }, [tasks]);

  return {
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
  };
}
