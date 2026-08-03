import { getChatHistory, clearChatHistory, processChatMessage, getSuggestedQuestions } from '../services/chat.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

/**
 * POST /api/v1/student/chat
 * Send a message to the AI assistant and get a streaming response
 */
export const chatController = async (req, res) => {
  const { message } = req.body;
  const { _id } = req.user;

  console.log('💬 Chat request received:', { userId: _id, message: message?.substring(0, 50) });

  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    console.log('❌ Invalid message');
    return res.status(400).json({
      success: false,
      message: 'Message is required and cannot be empty.',
    });
  }

  // Set headers for streaming
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  try {
    console.log('🔄 Processing chat message...');
    await processChatMessage(
      _id,
      message.trim(),
      // onChunk - stream text to client
      (chunk) => {
        console.log('📤 Sending chunk:', chunk?.substring(0, 30));
        res.write(`data: ${JSON.stringify({ type: 'chunk', content: chunk })}\n\n`);
      },
      // onComplete
      () => {
        console.log('✅ Chat completed');
        res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
        res.end();
      },
      // onError
      (error) => {
        console.error('❌ Chat error:', error);
        res.write(`data: ${JSON.stringify({ type: 'error', message: error.message })}\n\n`);
        res.end();
      }
    );
  } catch (error) {
    console.error('❌ Chat controller error:', error);
    res.write(`data: ${JSON.stringify({ type: 'error', message: error.message })}\n\n`);
    res.end();
  }
};

/**
 * GET /api/v1/student/chat/history
 * Get chat history for the authenticated user
 */
export const getChatHistoryController = async (req, res) => {
  const { _id } = req.user;

  const messages = await getChatHistory(_id);

  res.status(200).json({
    success: true,
    message: 'Chat history retrieved successfully.',
    data: messages,
  });
};

/**
 * DELETE /api/v1/student/chat/history
 * Clear chat history for the authenticated user
 */
export const clearChatHistoryController = async (req, res) => {
  const { _id } = req.user;

  const deleted = await clearChatHistory(_id);

  if (!deleted) {
    return res.status(404).json({
      success: false,
      message: 'No chat history found to clear.',
    });
  }

  res.status(200).json({
    success: true,
    message: 'Chat history cleared successfully.',
  });
};

/**
 * GET /api/v1/student/chat/suggestions
 * Get suggested questions based on user context
 */
export const getSuggestionsController = async (req, res) => {
  const { _id } = req.user;
  const { lastMessage, financialContext } = req.query;

  const context = {
    lastMessage,
    financialContext: financialContext ? JSON.parse(financialContext) : null,
  };

  const suggestions = await getSuggestedQuestions(_id, context);

  res.status(200).json({
    success: true,
    message: 'Suggestions retrieved successfully.',
    data: suggestions,
  });
};
