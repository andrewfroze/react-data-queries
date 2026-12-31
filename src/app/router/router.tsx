import { createBrowserRouter } from 'react-router-dom';

import { AppLayout } from '@/app/layout/AppLayout';
import { ExplorerPage } from '@/pages/ExplorerPage';
import { UserDetailsPage } from '@/pages/UserDetailsPage';
import { RepositoryDetailsPage } from '@/pages/RepositoryDetailsPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ErrorPage } from '@/pages/ErrorPage';

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: '/',
        errorElement: <ErrorPage />,
        element: <ExplorerPage />,
      },
      {
        path: '/users/:username',
        errorElement: <ErrorPage />,
        element: <UserDetailsPage />,
      },
      {
        path: '/repositories/:owner/:repo',
        errorElement: <ErrorPage />,
        element: <RepositoryDetailsPage />,
      },
      {
        path: '*',
        errorElement: <ErrorPage />,
        element: <NotFoundPage />,
      },
    ],
  },
]);
