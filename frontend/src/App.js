import React from 'react';
import './App.css';
import TodoApp from './components/TodoApp';

// PUBLIC_INTERFACE
function App() {
  /**
   * Render the TodoApp at the root. The index.js RouterSwitch maintains the dashboard route.
   * A subtle link to the dashboard is retained for navigation.
   */
  return (
    <div className="App" style={{ background: 'var(--bg-primary, #ffffff)' }}>
      <a
        href="#/dashboard"
        className="App-link"
        style={{ position: 'fixed', top: 12, right: 12, fontSize: 12, opacity: 0.8 }}
        aria-label="Open dashboard preview screen"
      >
        Go to dashboard
      </a>
      <TodoApp />
    </div>
  );
}

export default App;
