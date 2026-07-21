import { createBrowserRouter } from 'react-router-dom';
import { AuthRoute } from '@/features/auth/components/AuthRoute';
import { MainLayout } from '@/app/layouts/MainLayout';
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage';
import { ProjectsPage } from '@/features/projects/pages/ProjectsPage';
import { ProjectBoardPage } from '@/features/tasks/pages/ProjectBoardPage';
import { TeamsPage } from '@/features/teams/pages/TeamsPage';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/',
    element: <AuthRoute />,
    children: [
      {
        path: '/',
        element: <MainLayout />,
        children: [
          { index: true, element: <DashboardPage /> },
          { path: 'dashboard', element: <DashboardPage /> },
          { path: 'projects', element: <ProjectsPage /> },
          { path: 'projects/:projectId/board', element: <ProjectBoardPage /> },
          { path: 'teams', element: <TeamsPage /> },
          { path: 'settings', element: <div className="rounded-xl bg-white p-6 shadow-sm">Settings page coming soon.</div> },
        ],
      },
    ],
  },
]);
