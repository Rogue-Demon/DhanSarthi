export const dashboardPaths = {
  student: '/student',
  'working-professional': '/working-professional',
  business: '/business',
};

export const roleLabels = {
  student: 'Student',
  'working-professional': 'Working Professional',
  business: 'Business',
};

export const getDashboardPath = (role) => dashboardPaths[role] || dashboardPaths.student;
export const getRoleLabel = (role) => roleLabels[role] || 'Member';

export const getInitials = (fullName = '') => fullName
  .trim()
  .split(/\s+/)
  .filter(Boolean)
  .slice(0, 2)
  .map((part) => part[0].toUpperCase())
  .join('') || 'U';
