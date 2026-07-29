import { useAuth } from '../../hooks/useAuth';
import { StudentDashboard } from '../Student/StudentDashboard';
import { WorkingDashboard } from '../WorkingProfessional/WorkingDashboard';
import { BusinessDashboard } from '../Business/BusinessDashboard';

export const Dashboard = () => {
  const { role, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }

  switch (role) {
    case 'student':
      return <StudentDashboard />;
    case 'working-professional':
      return <WorkingDashboard />;
    case 'business':
      return <BusinessDashboard />;
    default:
      return <WorkingDashboard />;
  }
};
