import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { preloadInitialRoute } from '../router/lazy-routes';
import './app.css';
import App from './App';

async function bootstrapClient() {
  const rootElement = document.getElementById('root');

  if (!rootElement) {
    throw new Error('Root element #root not found in document.');
  }

  const preloaded = await preloadInitialRoute(window.location.pathname);

  const appTree = (
    <StrictMode>
      <BrowserRouter>
        <App
          resolvedToolComponents={preloaded.tools}
          resolvedStaticComponents={preloaded.staticPages}
        />
      </BrowserRouter>
    </StrictMode>
  );

  if (rootElement.hasChildNodes()) {
    hydrateRoot(rootElement, appTree);
  } else {
    createRoot(rootElement).render(appTree);
  }
}

void bootstrapClient();
