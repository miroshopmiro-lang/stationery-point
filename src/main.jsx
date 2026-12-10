import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { SEASON } from './data/christmas';

// The season theme keys off <html data-season>. index.html sets it statically (no flash);
// this keeps it in step with SEASON so turning SEASON off is enough.
if (SEASON) document.documentElement.dataset.season = SEASON;
else delete document.documentElement.dataset.season;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
