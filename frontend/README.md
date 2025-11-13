# Lightweight React Template for KAVIA

This project provides a minimal React template with a clean, modern UI and minimal dependencies.

## Features

- Lightweight: No heavy UI frameworks - uses only vanilla CSS and React
- Modern UI: Clean, responsive design with KAVIA brand styling
- Fast: Minimal dependencies for quick loading times
- Simple: Easy to understand and modify
- LocalStorage fallback: Works fully offline without a backend
- Remote API mode: Optional backend integration via environment variable

## Getting Started

In the project directory, you can run:

### `npm start`

Runs the app in development mode.  
Open http://localhost:3000 to view it in your browser.

### `npm test`

Launches the test runner.

### `npm run build`

Builds the app for production to the `build` folder.

## Runtime Modes

The app supports two modes out of the box:

1) LocalStorage mode (default)
- No environment variables required.
- All tasks are stored in the browser’s LocalStorage under the key dtm_tasks_v1.
- Great for local testing or fully offline usage.

How to use:
- Ensure REACT_APP_API_BASE is not set.
- Start the app normally:
  - npm start

2) Remote API mode (optional)
- When REACT_APP_API_BASE is set, the frontend will use a remote API for all CRUD operations.
- Network calls include simple retry/backoff to improve resilience to transient failures (e.g., temporary network hiccups or 5xx responses).
- Credentials (cookies) are included in requests to support session-based backends.

Required environment variable:
- REACT_APP_API_BASE: Base URL for the backend API.
  - Example values:
    - http://localhost:8000
    - https://api.example.com
  - Requests are made to: ${REACT_APP_API_BASE}/tasks

How to use:
- Temporarily set the variable when starting:
  - REACT_APP_API_BASE=http://localhost:8000 npm start
- Or export it in your shell:
  - export REACT_APP_API_BASE=http://localhost:8000
  - npm start

Notes:
- If the backend returns a 4xx response, the request is not retried.
- Transient failures (TypeError due to network, or 5xx server errors) are retried a few times with exponential backoff.
- If all retries fail, the UI will surface the error through the calling hooks and you may see console warnings.

## Other Environment Variables

The project template defines additional variables for broader platforms:
- REACT_APP_BACKEND_URL, REACT_APP_FRONTEND_URL, REACT_APP_WS_URL, REACT_APP_NODE_ENV, REACT_APP_NEXT_TELEMETRY_DISABLED, REACT_APP_ENABLE_SOURCE_MAPS, REACT_APP_PORT, REACT_APP_TRUST_PROXY, REACT_APP_LOG_LEVEL, REACT_APP_HEALTHCHECK_PATH, REACT_APP_FEATURE_FLAGS, REACT_APP_EXPERIMENTS_ENABLED

Unless you have a specific need, you can ignore them. Only REACT_APP_API_BASE affects task storage behavior.

## Customization

### Colors

The core theme for the app is defined in CSS (src/styles/todo.css and src/App.css). You can adjust variables to quickly restyle the UI.

### Components

This template uses pure HTML/CSS components instead of a UI framework.

Common components include:
- Buttons, filters, and task list items for the to-do app
- A dashboard preview (navigate to #/dashboard) for design reference

## Learn More

- React documentation: https://reactjs.org/
- Create React App docs: https://create-react-app.dev/
