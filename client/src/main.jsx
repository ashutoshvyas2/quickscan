import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Transparently pass localtunnel header for API calls
const originalFetch = window.fetch;
window.fetch = function(resource, config = {}) {
  config.headers = {
    ...(config.headers || {}),
    'bypass-tunnel-reminder': 'true'
  };
  return originalFetch(resource, config);
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
