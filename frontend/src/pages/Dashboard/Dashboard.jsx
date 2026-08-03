import { useAuth } from '../../hooks/useAuth';
import { StudentDashboard } from '../Student/StudentDashboard';
import { WorkingDashboard } from '../WorkingProfessional/WorkingDashboard';
import { BusinessDashboard } from '../Business/BusinessDashboard';
import { Loader } from '../../components/common/Loader/Loader';

export const Dashboard = () => {
  const { role, isLoading } = useAuth();

  if (isLoading) {
    return <Loader fullPage label="Loading your dashboard" />;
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