import { findProfileByUserId, updateProfileByUserId } from '../services/profile.service.js';

export const getProfile = async (req, res) => {
  const { role, _id } = req.user;
  const profile = await findProfileByUserId(_id, role);

  if (!profile) {
    const error = new Error('Profile not found. Please complete your profile.');
    error.statusCode = 404;
    throw error;
  }

  res.status(200).json({
    success: true,
    message: 'Profile retrieved successfully.',
    data: { profile },
  });
};

export const updateProfile = async (req, res) => {
  const { role, _id } = req.user;

  // Pass all body fields to service; service will handle role-specific logic
  const profile = await updateProfileByUserId(_id, role, req.body);

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully.',
    data: { profile },
  });
};