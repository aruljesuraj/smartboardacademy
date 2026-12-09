import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { SessionProvider } from './lib/session';
import { ToastProvider } from './components/ui';
import './styles.css';

// Old links from the first site (#t-abc123, #lectures) keep working.
{
  const h = location.hash;
  if (/^#t-/.test(h)) location.replace('#/t/' + h.slice(3));
  else if (/^#[a-z]+$/.test(h)) location.replace('#/' + (h === '#home' ? '' : h.slice(1)));
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <ToastProvider>
        <SessionProvider>
          <App />
        </SessionProvider>
      </ToastProvider>
    </HashRouter>
  </StrictMode>,
);
