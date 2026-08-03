import { api } from './api';

export const profileService = {
  getProfile: () => api.get('/profile'),
  updateProfile: (payload) => api.put('/profile', payload),
  getStudentProfile: () => api.get('/student/profile'),
  updateStudentProfile: (payload) => api.put('/student/profile', payload),
};