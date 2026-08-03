import { Router } from 'express';
import { getCurrentUser, login, logout, register, updateCurrentUser } from '../controllers/auth.controller.js';
import { authenticateUser } from '../middleware/auth.middleware.js';
import { validateRequest } from '../middleware/validation.middleware.js';
import { loginValidator, registerValidator } from '../validators/auth.validator.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

router.post('/register', registerValidator, validateRequest, asyncHandler(register));
router.post('/login', loginValidator, validateRequest, asyncHandler(login));
router.post('/logout', logout);
router.get('/me', authenticateUser, getCurrentUser);
router.put('/me', authenticateUser, asyncHandler(updateCurrentUser));

export default router;
