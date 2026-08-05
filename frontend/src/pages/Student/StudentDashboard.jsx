import { useEffect } from 'react';
import { useChat } from '../../hooks/useChat';
import { useFinancialHealth } from '../../hooks/useFinancialHealth';
import { useAnalytics } from '../../hooks/useAnalytics';
import { useInsights } from '../../hooks/useInsights';
import { ChatWorkspace } from '../../components/dashboard/ChatWorkspace/ChatWorkspace';
import { Loader } from '../../components/common/Loader/Loader';
import { EmptyState } from '../../components/common/EmptyState/EmptyState';

export const StudentDashboard = () => {
  const { messages, isLoading: isChatLoading, isStreaming, error: chatError, suggestions, sendMessage, regenerateLastMessage, clearConversation, loadHistory, loadSuggestions } = useChat();
  const { data: financialHealthData, isLoading: isFinancialHealthLoading, error: financialHealthError, fetchDashboardData: fetchFinancialHealth } = useFinancialHealth();
  const { data: analyticsData, isLoading: isAnalyticsLoading, error: analyticsError, fetchDashboardData: fetchAnalytics } = useAnalytics();
  const { data: insightsData, isLoading: isInsightsLoading, error: insightsError, fetchInsights } = useInsights();

  const isLoading = isFinancialHealthLoading || isAnalyticsLoading || isInsightsLoading;
  
  const hasError = financialHealthError || analyticsError || insightsError || chatError;

  useEffect(() => {
    const initializeDashboard = async () => {
      await Promise.all([
        fetchFinancialHealth(),
        fetchAnalytics(),
        fetchInsights(),
        loadHistory(),
        loadSuggestions(),
      ]);
    };

    initializeDashboard();
  }, [fetchFinancialHealth, fetchAnalytics, fetchInsights, loadHistory, loadSuggestions]);

  // Show loading state
  if (isLoading && messages.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome!</h1>
          <p className="mt-1 text-sm text-slate-600">Here is your financial overview for this month.</p>
        </div>
        <Loader fullPage label="Loading your AI Financial Workspace" />
      </div>
    );
  }

  // Show error state
  if (hasError && messages.length === 0) {
    const errorMessages = [];
    if (financialHealthError) errorMessages.push(`Financial Health: ${financialHealthError}`);
    if (analyticsError) errorMessages.push(`Analytics: ${analyticsError}`);
    if (insightsError) errorMessages.push(`Insights: ${insightsError}`);
    if (chatError) errorMessages.push(`Chat: ${chatError}`);
    
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome!</h1>
          <p className="mt-1 text-sm text-slate-600">Here is your financial overview for this month.</p>
        </div>
        <EmptyState
          title="Unable to load dashboard"
          description={errorMessages.join('\n')}
        />
      </div>
    );
  }

  // Show partial data view even if some requests failed
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Welcome!</h1>
        <p className="mt-1 text-sm text-slate-600">Here is your financial overview for this month.</p>
      </div>
      
      {/* Show error banner if there are errors but we still have data */}
      {hasError && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm text-amber-800">
            <strong>Note:</strong> Some dashboard sections may not load correctly due to connection issues. 
            Please try refreshing the page.
          </p>
        </div>
      )}

      {/* Chat Workspace - Fixed/Centered Layout */}
      <div className="flex justify-center">
        <div className="w-full max-w-5xl">
          <ChatWorkspace
            messages={messages}
            isLoading={isChatLoading}
            isStreaming={isStreaming}
            error={chatError}
            suggestions={suggestions}
            onSendMessage={sendMessage}
            onRegenerate={regenerateLastMessage}
            onClearConversation={clearConversation}
          />
        </div>
      </div>
    </div>
  );
};

