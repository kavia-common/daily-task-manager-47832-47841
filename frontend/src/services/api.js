const API_BASE = process.env.REACT_APP_API_BASE;

/**
 * PUBLIC_INTERFACE
 * listTasks returns all tasks from remote API or LocalStorage.
 */
export async function listTasks() {
  if (API_BASE) {
    const res = await fetch(`${API_BASE}/tasks`, { credentials: "include" });
    if (!res.ok) throw new Error(`listTasks failed: ${res.status}`);
    return res.json();
  }
  return lsList();
}

/**
 * PUBLIC_INTERFACE
 * createTask creates a task on remote or LocalStorage.
 */
export async function createTask(task) {
  if (API_BASE) {
    const res = await fetch(`${API_BASE}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(task),
    });
    if (!res.ok) throw new Error(`createTask failed: ${res.status}`);
    return res.json();
  }
  return lsCreate(task);
}

/**
 * PUBLIC_INTERFACE
 * updateTask updates a task by id.
 */
export async function updateTask(id, task) {
  if (API_BASE) {
    const res = await fetch(`${API_BASE}/tasks/${encodeURIComponent(id)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(task),
    });
    if (!res.ok) throw new Error(`updateTask failed: ${res.status}`);
    return res.json();
  }
  return lsUpdate(id, task);
}

/**
 * PUBLIC_INTERFACE
 * deleteTask deletes a task by id.
 */
export async function deleteTask(id) {
  if (API_BASE) {
    const res = await fetch(`${API_BASE}/tasks/${encodeURIComponent(id)}`, {
      method: "DELETE",
      credentials: "include",
    });
    if (!res.ok) throw new Error(`deleteTask failed: ${res.status}`);
    return true;
  }
  return lsDelete(id);
}

/* LocalStorage implementation */

const LS_KEY = "dtm_tasks_v1";

function readLS() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLS(tasks) {
  localStorage.setItem(LS_KEY, JSON.stringify(tasks));
}

// List
async function lsList() {
  return readLS();
}

// Create
async function lsCreate(task) {
  const list = readLS();
  const exists = list.find((t) => t.id === task.id);
  const toSave = exists ? list : [task, ...list];
  writeLS(toSave);
  return task;
}

// Update
async function lsUpdate(id, task) {
  const list = readLS();
  const updated = list.map((t) => (t.id === id ? { ...t, ...task } : t));
  writeLS(updated);
  return updated.find((t) => t.id === id);
}

// Delete
async function lsDelete(id) {
  const list = readLS();
  const updated = list.filter((t) => t.id !== id);
  writeLS(updated);
  return true;
}
