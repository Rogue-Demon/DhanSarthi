import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import { getDashboardPath } from '../../../utils/dashboardPaths';

export const RoleRoute = ({ allowedRoles }) => {
  const { user } = useAuth();

  if (!user || allowedRoles.includes(user.role)) return <Outlet />;
  return <Navigate replace to={getDashboardPath(user.role)} />;
};
