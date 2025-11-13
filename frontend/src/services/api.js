const API_BASE = process.env.REACT_APP_API_BASE;

/**
 * Simple, dependency-free retry with exponential backoff for fetch calls.
 * - Retries only for transient network failures (TypeError) or 5xx responses.
 * - 4xx errors are considered final and will not be retried.
 * - Uses credentials: "include" consistently when API_BASE is set.
 *
 * NOTE: When REACT_APP_API_BASE is not set, all operations fall back to LocalStorage.
 */
async function fetchWithRetry(input, init = {}, opts = {}) {
  const {
    retries = 2, // total attempts = retries + 1
    baseDelayMs = 300,
    maxDelayMs = 1200,
  } = opts;

  let attempt = 0;
  let lastError;

  while (attempt <= retries) {
    try {
      const res = await fetch(input, init);

      // 2xx success
      if (res.ok) return res;

      // 4xx: do not retry (client errors are not transient)
      if (res.status >= 400 && res.status < 500) {
        return res;
      }

      // 5xx: treat as transient; fall through to retry path
      lastError = new Error(`HTTP ${res.status}`);
    } catch (err) {
      // Network/TypeError (e.g., DNS, CORS preflight, connection reset)
      lastError = err;
    }

    // Exceeded attempts -> throw
    if (attempt === retries) break;

    // Backoff with jitter
    const delay = Math.min(baseDelayMs * Math.pow(2, attempt), maxDelayMs);
    const jittered = Math.floor(delay / 2 + Math.random() * delay);
    // eslint-disable-next-line no-await-in-loop
    await new Promise((r) => setTimeout(r, jittered));
    attempt += 1;
  }

  // If we get here, all retries exhausted
  throw lastError || new Error("Request failed after retries");
}

/**
 * PUBLIC_INTERFACE
 * listTasks returns all tasks from remote API or LocalStorage.
 * - Remote mode (REACT_APP_API_BASE set): includes retry/backoff on transient failures.
 * - Local mode: reads from LocalStorage.
 */
export async function listTasks() {
  if (API_BASE) {
    const res = await fetchWithRetry(`${API_BASE}/tasks`, { credentials: "include" });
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
    const res = await fetchWithRetry(
      `${API_BASE}/tasks`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(task),
      }
    );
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
    const res = await fetchWithRetry(
      `${API_BASE}/tasks/${encodeURIComponent(id)}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(task),
      }
    );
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
    const res = await fetchWithRetry(
      `${API_BASE}/tasks/${encodeURIComponent(id)}`,
      {
        method: "DELETE",
        credentials: "include",
      }
    );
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
