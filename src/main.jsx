import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Keep existing bookmarks and old campaign links working.
function migrateHash() {
  const route = location.hash.slice(1);
  if (/^\/(?:store|contact|about|product\/[a-z0-9-]+)?\/?(?:\?.*)?$/.test(route)) {
    history.replaceState(null, '', import.meta.env.BASE_URL + route.slice(1));
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
}
migrateHash();
window.addEventListener('hashchange', migrateHash);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
