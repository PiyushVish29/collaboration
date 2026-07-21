import { Navigate, Outlet } from 'react-router-dom';
import { useAuthContext } from '@/app/context/AuthContext';

export function AuthRoute() {
  const { isAuthenticated, isUserLoading } = useAuthContext();

  if (isUserLoading) {
    return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
