import { useEffect, useRef, useState } from 'react';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { Trash2, Sparkles, TrendingUp, Wallet, Target, Lightbulb, ChevronRight } from 'lucide-react';

export const ChatWorkspace = ({ 
  messages, 
  isLoading, 
  isStreaming, 
  error, 
  suggestions,
  onSendMessage, 
  onRegenerate, 
  onClearConversation 
}) => {
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const [showWelcome, setShowWelcome] = useState(true);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (messages.length > 0 && showWelcome) {
      setShowWelcome(false);
    }
    scrollToBottom();
  }, [messages, showWelcome]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getUserName = () => {
    // You can make this dynamic based on user data
    return 'Rahul';
  };

  const handleSuggestionClick = (suggestion) => {
    onSendMessage(suggestion);
  };

  const quickActions = [
    { icon: Wallet, label: 'Check Budget', query: 'What is my current budget status?' },
    { icon: TrendingUp, label: 'Investment Tips', query: 'Give me investment recommendations' },
    { icon: Target, label: 'Goal Planning', query: 'Help me plan my financial goals' },
    { icon: Lightbulb, label: 'Save More', query: 'How can I save more money?' }
  ];

  // Welcome Screen with Financial Overview
  if (showWelcome && messages.length === 0) {
    return (
      <div className="flex min-h-[620px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-emerald-50/80 via-white to-white px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600">
              <Sparkles className="text-white" size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">AI Financial Assistant</h2>
              <p className="text-xs text-slate-600">Your personal finance companion</p>
            </div>
          </div>
        </div>

        {/* Welcome Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {/* Greeting Section */}
          <div className="mb-6 text-center">
            <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-100 to-teal-100 mx-auto">
              <Sparkles className="text-emerald-700" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              {getGreeting()}, {getUserName()} 👋
            </h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              I'm your AI financial assistant. How can I help you today?
            </p>
          </div>


          {/* Quick Actions */}
          <div className="mb-6">
            <p className="text-xs font-semibold text-slate-700 mb-3 uppercase tracking-wide">Quick Actions</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {quickActions.map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSuggestionClick(action.query)}
                  className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-left text-sm text-slate-700 hover:border-emerald-500 hover:bg-emerald-50 transition-all group"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <action.icon size={16} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900">{action.label}</p>
                  </div>
                  <ChevronRight size={16} className="text-slate-400 group-hover:text-emerald-600 transition-colors" />
                </button>
              ))}
            </div>
          </div>

          {/* Suggested Questions */}
          {suggestions.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-slate-700 mb-3 uppercase tracking-wide">Suggested Questions</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {suggestions.slice(0, 6).map((suggestion, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-left text-sm text-slate-700 hover:border-emerald-500 hover:bg-emerald-50 transition-all"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Default Suggestions if no API suggestions */}
          {suggestions.length === 0 && (
            <div>
              <p className="text-xs font-semibold text-slate-700 mb-3 uppercase tracking-wide">Try Asking</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {[
                  'Can I afford a laptop?',
                  'Why is my budget decreasing?',
                  'Help me save more',
                  'Create a monthly plan',
                  'Suggest investment options',
                  'Explain Mutual Funds',
                  'Am I overspending?',
                  'What are my spending patterns?'
                ].map((suggestion, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-left text-sm text-slate-700 hover:border-emerald-500 hover:bg-emerald-50 transition-all"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <ChatInput
          onSend={onSendMessage}
          isLoading={isLoading}
          isStreaming={isStreaming}
          onStop={onRegenerate}
        />
      </div>
    );
  }

  // Regular Chat View
  return (
    <div className="flex min-h-[620px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-emerald-50/80 via-white to-white px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600">
            <Sparkles className="text-white" size={20} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">AI Financial Assistant</h2>
            <p className="text-xs text-slate-600">Active conversation</p>
          </div>
        </div>
        
        {messages.length > 0 && (
          <button
            onClick={onClearConversation}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 transition-colors"
            title="Clear conversation"
          >
            <Trash2 size={16} />
            Clear
          </button>
        )}
      </div>

      {/* Messages Area */}
      <div 
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto px-6 py-4"
        style={{ maxHeight: 'calc(100vh - 300px)' }}
      >
        <div className="space-y-4">
          {messages.map((message, idx) => (
            <ChatMessage
              key={message.id || idx}
              message={message}
              onRegenerate={onRegenerate}
              isLastAssistantMessage={
                message.role === 'assistant' && 
                idx === messages.length - 1 && 
                !message.isStreaming
              }
            />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="border-t border-red-200 bg-red-50 px-6 py-3">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Input Area */}
      <ChatInput
        onSend={onSendMessage}
        isLoading={isLoading}
        isStreaming={isStreaming}
        onStop={onRegenerate}
      />
    </div>
  );
};
