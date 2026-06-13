/**
 * Application Entry Point
 * -----------------------
 * This file is the first JavaScript file that runs when the app loads.
 * React 18 uses createRoot() instead of the older ReactDOM.render().
 *
 * React.StrictMode runs extra checks in development (double-invoking effects)
 * to help catch bugs early — it does not affect production builds.
 */
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// Mount the React app into the <div id="root"> element in index.html
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
