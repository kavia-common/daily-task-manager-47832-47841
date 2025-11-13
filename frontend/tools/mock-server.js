#!/usr/bin/env node
/**
 * Simple Express-based in-memory mock server for Tasks API.
 * Endpoints:
 *  - GET    /tasks
 *  - POST   /tasks
 *  - PATCH  /tasks/:id
 *  - DELETE /tasks/:id
 *
 * CORS enabled, JSON body parsing, in-memory persistence for duration of the process.
 * Fields: { id, title, completed, createdAt, updatedAt }
 *
 * Environment:
 *  - PORT (default: 4000)
 *  - CORS_ORIGIN (optional; default: * )
 */

const http = require('http');
const express = require('express');
const cors = require('cors');

const app = express();

// Configuration
const PORT = Number(process.env.PORT) || 4000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

// Middleware
app.use(cors({ origin: CORS_ORIGIN, credentials: true }));
app.use(express.json());

// In-memory store
let tasks = [];

// Utility: validate and normalize a task object
function toTask(obj) {
  if (!obj || typeof obj !== 'object') return null;
  const { id, title, completed, createdAt, updatedAt } = obj;
  if (typeof id !== 'string' || id.length === 0) return null;
  if (typeof title !== 'string' || title.trim().length === 0) return null;
  const nowIso = new Date().toISOString();
  return {
    id,
    title: title.trim(),
    completed: Boolean(completed),
    createdAt: createdAt || nowIso,
    updatedAt: updatedAt || nowIso,
  };
}

// Routes

// Healthcheck
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// GET /tasks - list all tasks
app.get('/tasks', (_req, res) => {
  res.json(tasks);
});

// POST /tasks - create a task (expects full object with id)
app.post('/tasks', (req, res) => {
  const incoming = toTask(req.body);
  if (!incoming) {
    return res.status(400).json({ error: 'Invalid task payload. Required: {id:string, title:string, completed?:boolean, createdAt?:ISO, updatedAt?:ISO}' });
  }

  // Prevent duplicates by id
  const exists = tasks.find((t) => t.id === incoming.id);
  if (exists) {
    // If already exists, return existing (idempotent create to match frontend LocalStorage logic)
    return res.status(200).json(exists);
  }

  // Ensure timestamps are ISO strings, update updatedAt to now
  const nowIso = new Date().toISOString();
  const toSave = {
    ...incoming,
    createdAt: incoming.createdAt || nowIso,
    updatedAt: nowIso,
  };

  tasks.unshift(toSave);
  return res.status(201).json(toSave);
});

// PATCH /tasks/:id - partial update
app.patch('/tasks/:id', (req, res) => {
  const { id } = req.params;
  const idx = tasks.findIndex((t) => t.id === id);
  if (idx === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const current = tasks[idx];
  const updates = req.body || {};
  let title = current.title;
  if (typeof updates.title === 'string') {
    const trimmed = updates.title.trim();
    if (trimmed.length === 0) {
      return res.status(400).json({ error: 'Title cannot be empty' });
    }
    title = trimmed;
  }

  const updated = {
    ...current,
    ...(updates.title !== undefined ? { title } : {}),
    ...(updates.completed !== undefined ? { completed: Boolean(updates.completed) } : {}),
    updatedAt: new Date().toISOString(),
  };

  tasks[idx] = updated;
  return res.json(updated);
});

// DELETE /tasks/:id - delete a task
app.delete('/tasks/:id', (req, res) => {
  const { id } = req.params;
  const before = tasks.length;
  tasks = tasks.filter((t) => t.id !== id);
  if (tasks.length === before) {
    return res.status(404).json({ error: 'Task not found' });
  }
  return res.status(204).send();
});

// Fallback 404
app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

const server = http.createServer(app);
server.listen(PORT, () => {
  console.log(`Mock server running on http://localhost:${PORT}`);
  console.log(`CORS origin: ${CORS_ORIGIN}`);
  console.log(`Endpoints: GET/POST /tasks, PATCH/DELETE /tasks/:id`);
});
