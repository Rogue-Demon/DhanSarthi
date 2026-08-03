import { Router } from 'express';
import { getStudentContextController } from '../controllers/context.controller.js';
import { authenticateUser } from '../middleware/auth.middleware.js';
import { authorizeRoles } from '../middleware/role.middleware.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

router.use(authenticateUser);

/**
 * GET /api/v1/student/context
 * Returns comprehensive financial context for AI-powered features.
 */
router.route('/student/context')
  .get(
    authorizeRoles('student'),
    asyncHandler(getStudentContextController),
  );

export default router;