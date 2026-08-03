import { Router } from 'express';
import { getStudentAnalytics, getStudentAnalyticsForDashboardController } from '../controllers/analytics.controller.js';
import { authenticateUser } from '../middleware/auth.middleware.js';
import { authorizeRoles } from '../middleware/role.middleware.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

router.use(authenticateUser);

// Student analytics routes
router.route('/student/analytics')
  .get(
    authorizeRoles('student'),
    asyncHandler(getStudentAnalytics),
  );

// Dashboard-specific lightweight version
router.route('/student/analytics/dashboard')
  .get(
    authorizeRoles('student'),
    asyncHandler(getStudentAnalyticsForDashboardController),
  );

export default router;