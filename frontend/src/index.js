import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import Dashboard1635 from './components/Dashboard1635';

// PUBLIC_INTERFACE
function RouterSwitch() {
  /** Basic hash-based route switch to avoid installing external router dependency.
   * Routes:
   * - "/" renders the default App
   * - "/dashboard" renders the Dashboard1635 screen
   */
  const [path, setPath] = React.useState(window.location.hash.replace('#', '') || '/');

  React.useEffect(() => {
    const onHashChange = () => setPath(window.location.hash.replace('#', '') || '/');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  if (path === '/dashboard') {
    return <Dashboard1635 />;
  }
  return <App />;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterSwitch />
  </React.StrictMode>
);
