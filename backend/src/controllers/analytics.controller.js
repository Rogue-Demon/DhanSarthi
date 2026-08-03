import { generateStudentAnalytics, getStudentAnalyticsForDashboard } from '../services/analytics.service.js';

/**
 * GET /api/v1/student/analytics
 * Returns complete analytics report for a student.
 */
export const getStudentAnalytics = async (req, res) => {
  const { _id } = req.user;

  const analytics = await generateStudentAnalytics(_id);

  if (!analytics) {
    const error = new Error('Student profile not found. Please complete your profile first.');
    error.statusCode = 404;
    throw error;
  }

  res.status(200).json({
    success: true,
    message: 'Analytics report generated successfully.',
    data: analytics,
  });
};

/**
 * GET /api/v1/student/analytics/dashboard
 * Lightweight version for dashboard widgets.
 */
export const getStudentAnalyticsForDashboardController = async (req, res) => {
  const { _id } = req.user;

  const data = await getStudentAnalyticsForDashboard(_id);

  if (!data) {
    const error = new Error('Student profile not found. Please complete your profile first.');
    error.statusCode = 404;
    throw error;
  }

  res.status(200).json({
    success: true,
    message: 'Dashboard analytics retrieved.',
    data,
  });
};
