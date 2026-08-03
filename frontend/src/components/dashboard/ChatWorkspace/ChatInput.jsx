import { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Mic, StopCircle, Sparkles } from 'lucide-react';

export const ChatInput = ({ onSend, isLoading, isStreaming, onStop }) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 200) + 'px';
    }
  }, [message]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      onSend(message.trim());
      setMessage('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const quickPrompts = [
    'Analyze my spending',
    'Investment tips',
    'Budget advice'
  ];

  return (
    <form onSubmit={handleSubmit} className="border-t border-slate-200 bg-white p-4">
      {/* Quick Prompts */}
      {!isStreaming && !isLoading && (
        <div className="mb-3 flex flex-wrap gap-2">
          {quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setMessage(prompt);
                textareaRef.current?.focus();
              }}
              className="flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs text-emerald-700 hover:bg-emerald-100 hover:border-emerald-300 transition-all"
            >
              <Sparkles size={12} />
              {prompt}
            </button>
          ))}
        </div>
      )}

      <div className="flex items-end gap-2">
        {/* Attachment Button */}
        <button
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
          title="Attach file (coming soon)"
          disabled
        >
          <Paperclip size={20} />
        </button>

        {/* Text Input */}
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me anything about your finances..."
            className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-12 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            rows={1}
            disabled={isLoading}
          />
        </div>

        {/* Voice Button (Placeholder) */}
        <button
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
          title="Voice input (coming soon)"
          disabled
        >
          <Mic size={20} />
        </button>

        {/* Send/Stop Button */}
        {isStreaming ? (
          <button
            type="button"
            onClick={onStop}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors"
            title="Stop generating"
          >
            <StopCircle size={20} />
          </button>
        ) : (
          <button
            type="submit"
            disabled={!message.trim() || isLoading}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
            title="Send message"
          >
            <Send size={20} />
          </button>
        )}
      </div>
    </form>
  );
};