import { useState, useCallback, useRef } from 'react';
import { sendChatMessage, getChatHistory, clearChatHistory, getSuggestedQuestions } from '../services/chatService';

export const useChat = () => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const abortControllerRef = useRef(null);

  const loadHistory = useCallback(async () => {
    try {
      const history = await getChatHistory();
      setMessages(history || []);
    } catch (err) {
      console.error('Failed to load chat history:', err);
    }
  }, []);

  const loadSuggestions = useCallback(async (context = {}) => {
    try {
      const data = await getSuggestedQuestions(context);
      setSuggestions(data || []);
    } catch (err) {
      console.error('Failed to load suggestions:', err);
    }
  }, []);

  const sendMessage = useCallback(async (content, financialContext = null) => {
    console.log('💬 sendMessage called with:', content);
    
    if (!content.trim() || isLoading) {
      console.log('⚠️ Message blocked:', !content.trim() ? 'empty' : 'loading');
      return;
    }

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    };

    console.log('✅ Adding user message:', userMessage);
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setIsStreaming(true);
    setError(null);

    const assistantMessage = {
      id: Date.now() + 1,
      role: 'assistant',
      content: '',
      timestamp: new Date(),
      isStreaming: true,
    };

    console.log('✅ Adding assistant message placeholder:', assistantMessage);
    setMessages(prev => [...prev, assistantMessage]);

    try {
      abortControllerRef.current = new AbortController();

      console.log('🔄 Calling sendChatMessage...');
      await sendChatMessage(
        content.trim(),
        (chunk) => {
          console.log('📨 Received chunk:', chunk);
          setMessages(prev =>
            prev.map(msg =>
              msg.id === assistantMessage.id
                ? { ...msg, content: msg.content + chunk }
                : msg
            )
          );
        },
        (fullResponse) => {
          console.log('✅ onComplete called with response length:', fullResponse?.length);
          setMessages(prev =>
            prev.map(msg =>
              msg.id === assistantMessage.id
                ? { ...msg, content: fullResponse, isStreaming: false }
                : msg
            )
          );
          
          // Load context-aware suggestions after response
          const lastUserMessage = [...messages, userMessage].reverse().find(m => m.role === 'user');
          if (lastUserMessage) {
            loadSuggestions({ 
              lastMessage: lastUserMessage.content,
              financialContext 
            });
          }
        },
        (err) => {
          console.error('❌ onError called:', err);
          setError(err.message || 'Failed to send message');
          setMessages(prev =>
            prev.map(msg =>
              msg.id === assistantMessage.id
                ? { ...msg, content: 'Sorry, I encountered an error. Please try again.', isStreaming: false }
                : msg
            )
          );
        }
      );
      
      console.log('✅ sendChatMessage completed');
    } catch (err) {
      console.error('❌ sendMessage catch block:', err);
      setError(err.message || 'Failed to send message');
    } finally {
      console.log('🏁 sendMessage finally block');
      setIsLoading(false);
      setIsStreaming(false);
      abortControllerRef.current = null;
    }
  }, [isLoading, messages, loadSuggestions]);

  const regenerateLastMessage = useCallback(async () => {
    const messagesArray = messages.filter(m => !m.isStreaming);
    if (messagesArray.length < 2) return;

    const lastUserMessage = [...messagesArray].reverse().find(m => m.role === 'user');
    if (!lastUserMessage) return;

    setMessages(prev => prev.slice(0, -1));
    await sendMessage(lastUserMessage.content);
  }, [messages, sendMessage]);

  const clearConversation = useCallback(async () => {
    try {
      await clearChatHistory();
      setMessages([]);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to clear conversation');
    }
  }, []);

  const stopStreaming = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setIsStreaming(false);
      setIsLoading(false);
      setMessages(prev =>
        prev.map(msg =>
          msg.isStreaming ? { ...msg, isStreaming: false } : msg
        )
      );
    }
  }, []);

  return {
    messages,
    isLoading,
    isStreaming,
    error,
    suggestions,
    sendMessage,
    regenerateLastMessage,
    clearConversation,
    stopStreaming,
    loadHistory,
    loadSuggestions,
  };
};