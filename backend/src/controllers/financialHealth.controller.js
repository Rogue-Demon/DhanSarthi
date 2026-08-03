import { generateStudentFinancialHealthReport, getStudentFinancialHealthForDashboard } from '../services/financialHealth.service.js';

/**
 * GET /api/v1/student/financial-health
 * Returns the complete financial health report for a student.
 */
export const getStudentFinancialHealth = async (req, res) => {
  const { _id } = req.user;

  const report = await generateStudentFinancialHealthReport(_id);

  if (!report) {
    const error = new Error('Student profile not found. Please complete your profile first.');
    error.statusCode = 404;
    throw error;
  }

  res.status(200).json({
    success: true,
    message: 'Financial health report generated successfully.',
    data: report,
  });
};

/**
 * GET /api/v1/student/financial-health/dashboard
 * Lightweight version for the dashboard widgets.
 */
export const getStudentFinancialHealthForDashboardController = async (req, res) => {
  const { _id } = req.user;

  const data = await getStudentFinancialHealthForDashboard(_id);

  if (!data) {
    const error = new Error('Student profile not found.');
    error.statusCode = 404;
    throw error;
  }

  res.status(200).json({
    success: true,
    message: 'Dashboard financial health data retrieved.',
    data,
  });
};