import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { ErrorBoundary } from './components/ErrorBoundary.jsx';
import { MaintenanceGate } from './components/MaintenanceGate.jsx';
import { GuestLearnEntryGate } from './components/GuestLearnEntryGate.jsx';
import { AppUrlRouterBridge } from './components/AppUrlRouterBridge.jsx';
import { PostDeleteConfirmGuard } from './components/PostDeleteConfirmGuard.jsx';
import './index.css';

window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  if (!sessionStorage.getItem('nt_preload_reloaded')) {
    sessionStorage.setItem('nt_preload_reloaded', '1');
    window.location.reload();
  }
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).catch(() => {});
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <MaintenanceGate>
        <AppUrlRouterBridge />
        <PostDeleteConfirmGuard />
        <GuestLearnEntryGate>
          <App />
        </GuestLearnEntryGate>
      </MaintenanceGate>
    </ErrorBoundary>
  </React.StrictMode>
);
