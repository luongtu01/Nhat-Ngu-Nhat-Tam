import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { ErrorBoundary } from './components/ErrorBoundary.jsx';
import './index.css';

try {
  const currentUrl = new URL(window.location.href);
  if (currentUrl.searchParams.has('_refresh')) {
    currentUrl.searchParams.delete('_refresh');
    window.history.replaceState({}, '', currentUrl.toString());
  }
} catch {
  // Bỏ qua
}

window.addEventListener('vite:preloadError', async (event) => {
  event.preventDefault();
  if (!sessionStorage.getItem('nt_preload_reloaded_v23')) {
    sessionStorage.setItem('nt_preload_reloaded_v23', '1');
    try {
      if ('caches' in window) {
        const names = await caches.keys();
        await Promise.all(names.map((n) => caches.delete(n)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
    } catch {
      // Bỏ qua
    }
    const url = new URL(window.location.href);
    url.searchParams.set('_refresh', String(Date.now()));
    window.location.replace(url.toString());
  }
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
