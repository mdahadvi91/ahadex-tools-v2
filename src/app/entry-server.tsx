import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { ssrStaticComponents, ssrToolComponents } from '../router/route-registry.ssr';
import App from './App';

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App
          resolvedToolComponents={ssrToolComponents}
          resolvedStaticComponents={ssrStaticComponents}
        />
      </StaticRouter>
    </StrictMode>,
  );
}
