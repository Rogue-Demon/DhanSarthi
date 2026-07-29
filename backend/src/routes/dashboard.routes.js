import { Router } from 'express';
import { getDashboard } from '../controllers/dashboard.controller.js';
import { authenticateUser } from '../middleware/auth.middleware.js';
import { authorizeRoles } from '../middleware/role.middleware.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

router.use(authenticateUser);
router.use(authorizeRoles('student', 'working-professional', 'business'));

router.route('/dashboard')
  .get(asyncHandler(getDashboard));

export default router;
