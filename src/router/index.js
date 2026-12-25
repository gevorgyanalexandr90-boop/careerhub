import { createBrowserRouter } from 'react-router';
import { createEmbeddedRouter } from './embeddedRouter.js';
import { routes } from './routes.jsx';

// The single-file build has no server behind it, so it cannot use real paths.
export const router = import.meta.env.MODE === 'single' ? createEmbeddedRouter(routes) : createBrowserRouter(routes);
