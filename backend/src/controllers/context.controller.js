import { getStudentContext } from '../services/context.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

/**
 * GET /api/v1/student/context
 * Returns comprehensive financial context for AI-powered features.
 */
export const getStudentContextController = async (req, res) => {
  const { _id } = req.user;

  const contextResponse = await getStudentContext(_id);

  if (!contextResponse) {
    return res.status(404).json({
      success: false,
      message: 'Student profile not found. Please complete your profile first.',
    });
  }

  res.status(200).json(contextResponse);
};