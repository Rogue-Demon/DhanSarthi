   import { User, Bot, Copy, RefreshCw, Check, TrendingUp, TrendingDown, AlertCircle, CheckCircle, Target, DollarSign } from 'lucide-react';
import { useState } from 'react';

export const ChatMessage = ({ message, onRegenerate, isLastAssistantMessage }) => {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      {/* Avatar */}
      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
        isUser ? 'bg-emerald-600 text-white' : 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white'
      }`}>
        {isUser ? <User size={18} /> : <Bot size={18} />}
      </div>

      {/* Message Content */}
      <div className={`flex-1 ${isUser ? 'flex justify-end' : ''}`}>
        <div className={`inline-block max-w-[85%] rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-emerald-600 text-white rounded-tr-sm'
            : 'bg-white border border-slate-200 text-slate-800 rounded-tl-sm shadow-sm'
        }`}>
          {/* Timestamp */}
          <div className={`mb-1 text-xs ${isUser ? 'text-emerald-100' : 'text-slate-500'}`}>
            {message.timestamp && new Date(message.timestamp).toLocaleTimeString([], { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </div>

          {/* Message Text with enhanced Markdown rendering */}
          <div className="text-sm leading-relaxed">
            {isUser ? (
              <span className="whitespace-pre-wrap break-words">{message.content}</span>
            ) : (
              <div
                dangerouslySetInnerHTML={{
                  __html: renderEnhancedMarkdown(message.content, isUser),
                }}
              />
            )}
          </div>

          {/* Enhanced streaming indicator with typing animation */}
          {message.isStreaming && (
            <div className="mt-3 flex items-center gap-1">
              <div className="h-2 w-2 animate-bounce rounded-full bg-emerald-600" style={{ animationDelay: '0ms' }} />
              <div className="h-2 w-2 animate-bounce rounded-full bg-emerald-600" style={{ animationDelay: '150ms' }} />
              <div className="h-2 w-2 animate-bounce rounded-full bg-emerald-600" style={{ animationDelay: '300ms' }} />
            </div>
          )}
        </div>

        {/* Message Actions */}
        {!isUser && !message.isStreaming && (
          <div className="mt-1 flex items-center gap-2 px-1">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-700 transition-colors"
              title="Copy message"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
            
            {isLastAssistantMessage && onRegenerate && (
              <button
                onClick={onRegenerate}
                className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-700 transition-colors"
                title="Regenerate response"
              >
                <RefreshCw size={14} />
                Regenerate
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Enhanced markdown renderer with tables, lists, and card support
const renderEnhancedMarkdown = (text, isUser) => {
  if (!text) return '';

  // Escape HTML to prevent XSS from raw HTML in AI responses
  let html = text
    .replace(/&/g, String.fromCharCode(38, 97, 109, 112, 59))   // &
    .replace(/</g, String.fromCharCode(38, 108, 116, 59))        // <
    .replace(/>/g, String.fromCharCode(38, 103, 116, 59));       // >

  // Code blocks with syntax highlighting
  html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (match, lang, code) => {
    return `<pre class="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto my-3 text-xs font-mono"><code>${code.trim()}</code></pre>`;
  });

  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code class="bg-slate-100 px-1.5 py-0.5 rounded text-xs font-mono text-slate-800">$1</code>');

  // Bold
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold">$1</strong>');

  // Italic
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');

  // Headers
  html = html.replace(/^### (.+)$/gm, '<h3 class="font-semibold text-base mt-3 mb-2 text-slate-900">$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2 class="font-semibold text-lg mt-3 mb-2 text-slate-900">$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1 class="font-semibold text-xl mt-3 mb-2 text-slate-900">$1</h1>');

  // Enhanced lists with better styling
  html = html.replace(/^\* (.+)$/gm, '<li class="ml-4 mb-1 flex items-start gap-2"><span class="text-emerald-600 mt-1">•</span><span>$1</span></li>');
  html = html.replace(/^- (.+)$/gm, '<li class="ml-4 mb-1 flex items-start gap-2"><span class="text-emerald-600 mt-1">•</span><span>$1</span></li>');
  html = html.replace(/^\d+\. (.+)$/gm, '<li class="ml-4 mb-1 flex items-start gap-2"><span class="text-emerald-600 font-semibold">$&</span></li>');

  // Enhanced tables with better styling
  const tableRegex = /\|(.+)\|/g;
  let tableMatch;
  let tableCount = 0;
  const tables = [];
  
  while ((tableMatch = tableRegex.exec(html)) !== null) {
    const cells = tableMatch[1].split('|').filter(c => c.trim());
    if (cells.every(c => c.trim().match(/^[-]+$/))) continue; // Skip separator rows
    
    if (!tables[tableCount]) tables[tableCount] = [];
    tables[tableCount].push(cells);
  }

  // Replace table rows with enhanced styling
  html = html.replace(/\|(.+)\|/g, (match) => {
    const cells = match.split('|').filter(c => c.trim());
    if (cells.every(c => c.trim().match(/^[-]+$/))) return ''; // Skip separator rows
    return '<tr>' + cells.map(c => `<td class="border border-slate-300 px-3 py-2 text-sm">${c.trim()}</td>`).join('') + '</tr>';
  });

  // Wrap consecutive table rows in table element
  html = html.replace(/(<tr>.*<\/tr>\s*)+/g, (match) => {
    return `<div class="overflow-x-auto my-3"><table class="min-w-full border-collapse border border-slate-300">${match}</table></div>`;
  });

  // Line breaks
  html = html.replace(/\n/g, '<br />');

  // Wrap consecutive list items in ul
  html = html.replace(/(<li.*?<\/li>\s*)+/g, (match) => {
    return `<ul class="my-2">${match}</ul>`;
  });

  return html;
};

// Card components for financial recommendations
export const FinancialCard = ({ type, title, value, description, trend, action }) => {
  const cardConfig = {
    savings: {
      icon: DollarSign,
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      iconColor: 'text-emerald-600',
      titleColor: 'text-emerald-900'
    },
    investment: {
      icon: TrendingUp,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      iconColor: 'text-blue-600',
      titleColor: 'text-blue-900'
    },
    goal: {
      icon: Target,
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      iconColor: 'text-purple-600',
      titleColor: 'text-purple-900'
    },
    budget: {
      icon: AlertCircle,
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      iconColor: 'text-amber-600',
      titleColor: 'text-amber-900'
    },
    alert: {
      icon: AlertCircle,
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      iconColor: 'text-red-600',
      titleColor: 'text-red-900'
    },
    success: {
      icon: CheckCircle,
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      iconColor: 'text-green-600',
      titleColor: 'text-green-900'
    }
  };

  const config = cardConfig[type] || cardConfig.savings;
  const Icon = config.icon;

  return (
    <div className={`${config.bgColor} ${config.borderColor} border rounded-lg p-4 my-3`}>
      <div className="flex items-start gap-3">
        <div className={`${config.iconColor} mt-0.5`}>
          <Icon size={20} />
        </div>
        <div className="flex-1">
          <h4 className={`font-semibold text-sm ${config.titleColor} mb-1`}>{title}</h4>
          {value && (
            <p className="text-2xl font-bold text-slate-900 mb-1">{value}</p>
          )}
          {description && (
            <p className="text-xs text-slate-600 mb-2">{description}</p>
          )}
          {trend && (
            <div className={`flex items-center gap-1 text-xs font-medium ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {trend > 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              {Math.abs(trend)}% {trend > 0 ? 'increase' : 'decrease'}
            </div>
          )}
          {action && (
            <button className="mt-2 text-xs font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
              {action} →
            </button>
          )}
        </div>
      </div>
    </div>
  );
};