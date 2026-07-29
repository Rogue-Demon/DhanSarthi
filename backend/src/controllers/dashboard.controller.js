import { getDashboardByRole } from '../services/dashboard.service.js';

export const getDashboard = async (req, res) => {
  const { role, _id } = req.user;
  const dashboardData = await getDashboardByRole(_id, role);

  res.status(200).json({
    success: true,
    message: 'Dashboard data retrieved successfully.',
    data: dashboardData,
  });
};
