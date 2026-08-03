import { Router } from 'express';
import { getStudentFinancialHealth, getStudentFinancialHealthForDashboardController } from '../controllers/financialHealth.controller.js';
import { authenticateUser } from '../middleware/auth.middleware.js';
import { authorizeRoles } from '../middleware/role.middleware.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

router.use(authenticateUser);

// Student financial health routes
router.route('/student/financial-health')
  .get(
    authorizeRoles('student'),
    asyncHandler(getStudentFinancialHealth),
  );

// Dashboard-specific lightweight version
router.route('/student/financial-health/dashboard')
  .get(
    authorizeRoles('student'),
    asyncHandler(getStudentFinancialHealthForDashboardController),
  );

export default router;