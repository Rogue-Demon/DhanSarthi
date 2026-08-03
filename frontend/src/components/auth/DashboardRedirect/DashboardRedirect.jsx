import { Navigate } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import { getDashboardPath } from '../../../utils/dashboardPaths';

export const DashboardRedirect = () => {
  const { user } = useAuth();
  return <Navigate replace to={getDashboardPath(user?.role)} />;
};
