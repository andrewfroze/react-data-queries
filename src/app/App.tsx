import { StoreProvider } from './providers/StoreProvider.tsx';
import { RouterProvider } from 'react-router-dom';
import { router } from '@/app/router/router.tsx';
import '@/shared/styles/globals.css';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole GitHub Explorer here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
export function App() {
  return (
    <StoreProvider>
      <RouterProvider router={router} />
    </StoreProvider>
  );
}
