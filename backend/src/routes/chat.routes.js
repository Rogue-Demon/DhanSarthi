import { Router } from 'express';
import { chatController, getChatHistoryController, clearChatHistoryController, getSuggestionsController } from '../controllers/chat.controller.js';
import { authenticateUser } from '../middleware/auth.middleware.js';
import { authorizeRoles } from '../middleware/role.middleware.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import rateLimit from 'express-rate-limit';

// Rate limiter for chat endpoint to prevent abuse
const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 50, // Limit each user to 50 requests per windowMs
  message: {
    success: false,
    message: 'Too many chat requests. Please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

const router = Router();

router.use(authenticateUser);

/**
 * POST /api/v1/student/chat
 * Send a message to the AI assistant (streaming)
 */
router.route('/student/chat')
  .post(
    authorizeRoles('student'),
    chatLimiter,
    asyncHandler(chatController)
  );

/**
 * GET /api/v1/student/chat/history
 * Get chat history for the authenticated user
 */
router.route('/student/chat/history')
  .get(
    authorizeRoles('student'),
    asyncHandler(getChatHistoryController)
  );

/**
 * DELETE /api/v1/student/chat/history
 * Clear chat history for the authenticated user
 */
router.route('/student/chat/history')
  .delete(
    authorizeRoles('student'),
    asyncHandler(clearChatHistoryController)
  );

/**
 * GET /api/v1/student/chat/suggestions
 * Get suggested questions based on user context
 */
router.route('/student/chat/suggestions')
  .get(
    authorizeRoles('student'),
    asyncHandler(getSuggestionsController)
  );

export default router;