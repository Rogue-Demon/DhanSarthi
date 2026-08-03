import { Router } from 'express';
import { body } from 'express-validator';
import { getProfile, updateProfile } from '../controllers/profile.controller.js';
import { authenticateUser } from '../middleware/auth.middleware.js';
import { authorizeRoles } from '../middleware/role.middleware.js';
import { validateRequest } from '../middleware/validation.middleware.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

router.use(authenticateUser);

// Student-specific profile routes
router.route('/student/profile')
  .get(
    authorizeRoles('student'),
    asyncHandler(getProfile),
  )
  .put(
    authorizeRoles('student'),
    [
      body('college').optional().trim().isLength({ max: 200 }).withMessage('College name must be at most 200 characters.'),
      body('course').optional().trim().isLength({ max: 200 }).withMessage('Course name must be at most 200 characters.'),
      body('year').optional({ values: 'null' }).isInt({ min: 1, max: 6 }).withMessage('Year must be between 1 and 6.'),
      body('semester').optional({ values: 'null' }).isInt({ min: 1, max: 12 }).withMessage('Semester must be between 1 and 12.'),
      body('dateOfBirth').optional({ values: 'null' }).isISO8601().withMessage('Date of birth must be a valid date.'),
      body('gender').optional().isIn(['male', 'female', 'other']).withMessage('Gender must be male, female, or other.'),
      body('address').optional().trim().isLength({ max: 500 }).withMessage('Address must be at most 500 characters.'),
      body('city').optional().trim().isLength({ max: 100 }).withMessage('City must be at most 100 characters.'),
      body('state').optional().trim().isLength({ max: 100 }).withMessage('State must be at most 100 characters.'),
      body('country').optional().trim().isLength({ max: 100 }).withMessage('Country must be at most 100 characters.'),
      body('monthlyPocketMoney').optional({ values: 'null' }).isFloat({ min: 0 }).withMessage('Monthly pocket money must be a positive number.'),
      body('educationType').optional().trim().isLength({ max: 100 }).withMessage('Education type must be at most 100 characters.'),
      body('guardianName').optional().trim().isLength({ max: 100 }).withMessage('Guardian name must be at most 100 characters.'),
      body('guardianPhone').optional().trim().matches(/^\d{10}$/).withMessage('Guardian phone must be a valid 10-digit number.'),
      body('financialGoal').optional().trim().isLength({ max: 500 }).withMessage('Financial goal must be at most 500 characters.'),
      body('learningLevel').optional().trim().isLength({ max: 100 }).withMessage('Learning level must be at most 100 characters.'),
      validateRequest,
    ],
    asyncHandler(updateProfile),
  );

// Generic profile routes (for all roles)
router.route('/profile')
  .get(
    authorizeRoles('student', 'working-professional', 'business'),
    asyncHandler(getProfile),
  )
  .put(
    authorizeRoles('student', 'working-professional', 'business'),
    asyncHandler(updateProfile),
  );

export default router;