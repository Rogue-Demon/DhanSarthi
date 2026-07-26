import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import { Loader } from '../../common/Loader/Loader';

export const ProtectedRoute = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <Loader fullPage label="Checking your session" />;
  if (!isAuthenticated) return <Navigate replace state={{ from: location }} to="/login" />;
  return <Outlet />;
};
