import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ThemeProvider } from './ThemeContext';
import { ClickEffectProvider } from './components/ClickEffectProvider';
import { AdminProvider } from './AdminContext';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <ThemeProvider>
      <AdminProvider>
        <ClickEffectProvider>
          <App />
        </ClickEffectProvider>
      </AdminProvider>
    </ThemeProvider>
  </React.StrictMode>
);