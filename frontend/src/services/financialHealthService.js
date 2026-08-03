import { api } from './api';

export const financialHealthService = {
  getFullReport: () => api.get('/student/financial-health'),
  getDashboardData: () => api.get('/student/financial-health/dashboard'),
};