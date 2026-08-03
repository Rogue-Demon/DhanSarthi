import { api } from './api';

/**
 * Send a message to the AI assistant and stream the response
 */
export const sendChatMessage = async (message, onChunk, onComplete, onError) => {
  console.log('🚀 Sending chat message:', message);
  
  try {
    const response = await fetch(`${api.defaults.baseURL}/student/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message }),
      credentials: 'include',
    });

    console.log('📡 Response status:', response.status, response.statusText);

    if (!response.ok) {
      const error = await response.json();
      console.error('❌ Response error:', error);
      throw new Error(error.message || 'Failed to send message');
    }

    console.log('✅ Response OK, starting to read stream...');
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let fullResponse = '';
    let buffer = '';
    let chunkCount = 0;

    while (true) {
      const { done, value } = await reader.read();
      
      if (done) {
        console.log(`✅ Stream ended. Total chunks: ${chunkCount}, Full response length: ${fullResponse.length}`);
        if (onComplete) onComplete(fullResponse);
        break;
      }

      const chunk = decoder.decode(value, { stream: true });
      buffer += chunk;

      // Process all complete SSE messages in the buffer
      const lines = buffer.split('\n');
      buffer = lines.pop() || ''; // Keep the last incomplete line in the buffer

      for (const line of lines) {
        const trimmedLine = line.trim();
        
        if (!trimmedLine || !trimmedLine.startsWith('data: ')) {
          continue;
        }

        const data = trimmedLine.slice(6).trim();
        
        if (data === '[DONE]') {
          console.log('✅ Received [DONE] signal');
          if (onComplete) onComplete(fullResponse);
          return fullResponse;
        }

        try {
          const parsed = JSON.parse(data);
          console.log('📦 Parsed SSE:', parsed.type, parsed.content ? `(length: ${parsed.content.length})` : '');
          
          if (parsed.type === 'chunk' && parsed.content) {
            fullResponse += parsed.content;
            chunkCount++;
            if (onChunk) onChunk(parsed.content);
          } else if (parsed.type === 'error') {
            console.error('❌ SSE Error:', parsed.message);
            const error = new Error(parsed.message || 'Unknown error');
            if (onError) onError(error);
            throw error;
          } else if (parsed.type === 'done') {
            console.log('✅ Received done event');
            if (onComplete) onComplete(fullResponse);
            return fullResponse;
          }
        } catch (e) {
          // Ignore parse errors for incomplete chunks
          if (e instanceof SyntaxError) {
            console.warn('⚠️ SyntaxError parsing SSE, continuing...');
            continue;
          }
          if (e instanceof Error && e.message.includes('Unknown error')) throw e;
        }
      }
    }

    console.log('✅ Function completed, returning fullResponse');
    return fullResponse;
  } catch (error) {
    console.error('❌ Chat error:', error);
    if (onError) onError(error);
    throw error;
  }
};

/**
 * Send a message to the AI assistant and stream the response (legacy wrapper)
 * @deprecated Use sendChatMessage instead
 */
export const sendChatMessageLegacy = async (message, onChunk, onComplete, onError) => {
  try {
    const response = await fetch(`${api.defaults.baseURL}/student/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message }),
      credentials: 'include',
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to send message');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let fullResponse = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        // Stream ended, call onComplete with the full response
        if (onComplete) onComplete(fullResponse);
        break;
      }

      const chunk = decoder.decode(value);
      const lines = chunk.split('\n');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);
          if (data === '[DONE]') {
            if (onComplete) onComplete(fullResponse);
            return fullResponse;
          }

          try {
            const parsed = JSON.parse(data);
            if (parsed.type === 'chunk' && parsed.content) {
              fullResponse += parsed.content;
              if (onChunk) onChunk(parsed.content);
            } else if (parsed.type === 'error') {
              const error = new Error(parsed.message || 'Unknown error');
              if (onError) onError(error);
              throw error;
            } else if (parsed.type === 'done') {
              if (onComplete) onComplete(fullResponse);
              return fullResponse;
            }
          } catch (e) {
            // Ignore parse errors for incomplete chunks
            if (e instanceof SyntaxError) continue;
            throw e;
          }
        }
      }
    }

    return fullResponse;
  } catch (error) {
    if (onError) onError(error);
    throw error;
  }
};

/**
 * Get chat history
 */
export const getChatHistory = async () => {
  const response = await api.get('/student/chat/history');
  return response.data.data;
};

/**
 * Clear chat history
 */
export const clearChatHistory = async () => {
  const response = await api.delete('/student/chat/history');
  return response.data;
};

/**
 * Get suggested questions based on user context
 */
export const getSuggestedQuestions = async (context = {}) => {
  const response = await api.get('/student/chat/suggestions', { params: context });
  return response.data.data;
};
