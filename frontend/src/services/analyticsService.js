import { api } from './api';

export const analyticsService = {
  getFullReport: () => api.get('/student/analytics'),
  getDashboardData: () => api.get('/student/analytics/dashboard'),
};