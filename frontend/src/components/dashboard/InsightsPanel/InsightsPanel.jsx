import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  Lightbulb, 
  Calendar, 
  DollarSign,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

export const InsightsPanel = ({ data, isLoading }) => {
  if (isLoading) {
    return <InsightsPanelSkeleton />;
  }

  if (!data) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <p className="text-sm text-slate-600">No insights available</p>
      </div>
    );
  }

  const {
  insights = [],
  recommendations = [],
  alerts = [],
} = data;

const analytics = data.analytics || {};

  return (
    <div className="space-y-4">
      {/* Financial Health Overview */}
      {analytics.financialHealth && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="text-sm font-semibold text-slate-900 mb-4">Financial Health</h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold text-slate-900">
                {analytics.financialHealth.score || 0}
                <span className="text-lg text-slate-500">/100</span>
              </p>
              <p className="text-xs text-slate-600 mt-1 capitalize">
                {analytics.financialHealth.level || 'N/A'}
              </p>
            </div>
            <div className={`h-16 w-16 rounded-full flex items-center justify-center ${
              (analytics.financialHealth.score || 0) >= 70 ? 'bg-emerald-100 text-emerald-700' :
              (analytics.financialHealth.score || 0) >= 40 ? 'bg-amber-100 text-amber-700' :
              'bg-red-100 text-red-700'
            }`}>
              <TrendingUp size={28} />
            </div>
          </div>
        </div>
      )}

      {/* Savings Trend */}
      {analytics.cashFlow?.savingsTrend && analytics.cashFlow.savingsTrend.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="text-sm font-semibold text-slate-900 mb-4">Savings Trend</h3>
          <div className="flex items-end gap-1 h-24">
            {analytics.cashFlow.savingsTrend.map((point, idx) => {
              const maxValue = Math.max(...analytics.cashFlow.savingsTrend.map(s => s.value));
              const height = maxValue > 0 ? (point.value / maxValue) * 100 : 0;
              return (
                <div key={point.month} className="flex-1 flex flex-col items-center gap-1">
                  <div 
                    className="w-full bg-emerald-500 rounded-t transition-all duration-300 hover:bg-emerald-600"
                    style={{ height: `${Math.max(height, 5)}%` }}
                    title={`${point.month}: ₹${point.value.toLocaleString()}`}
                  />
                </div>
              );
            })}
          </div>
          <div className="flex justify-between mt-2 text-xs text-slate-500">
            {analytics.cashFlow.savingsTrend.map((point) => (
              <span key={point.month}>{point.month.split(' ')[0]}</span>
            ))}
          </div>
        </div>
      )}

      {/* Monthly Spending */}
      {analytics.cashFlow && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Monthly Spending</h3>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-600">Income</span>
              <span className="text-sm font-semibold text-emerald-600">
                ₹{analytics.cashFlow.monthlyIncome?.toLocaleString() || 0}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-600">Expenses</span>
              <span className="text-sm font-semibold text-rose-600">
                ₹{analytics.cashFlow.monthlyExpenses?.toLocaleString() || 0}
              </span>
            </div>
            <div className="flex justify-between items-center border-t border-slate-100 pt-2">
              <span className="text-xs font-medium text-slate-700">Savings</span>
              <span className="text-sm font-bold text-slate-900">
                ₹{analytics.cashFlow.monthlySavings?.toLocaleString() || 0}
              </span>
            </div>
            <div className="flex items-center gap-1 text-xs">
              <span className="text-slate-600">Savings Rate:</span>
              <span className="font-semibold text-slate-900">{analytics.cashFlow.savingsRate || 0}%</span>
            </div>
          </div>
        </div>
      )}

      {/* Budget Usage */}
      {analytics.budgetAllocation && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Budget Usage</h3>
          <div className="space-y-3">
            {analytics.budgetAllocation.categories?.map((category, idx) => (
              <div key={category.name || idx}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-600">{category.name}</span>
                  <span className="text-slate-600">
                    ₹{category.spent?.toLocaleString() || 0} / ₹{category.allocated?.toLocaleString() || 0}
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      (category.utilization || 0) > 90 ? 'bg-red-500' :
                      (category.utilization || 0) > 70 ? 'bg-amber-500' :
                      'bg-emerald-500'
                    }`}
                    style={{ width: `${Math.min(category.utilization || 0, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100">
            <div className="flex justify-between text-xs">
              <span className="text-slate-600">Overall Utilization</span>
              <span className="font-semibold text-slate-900">{analytics.budgetAllocation.utilization || 0}%</span>
            </div>
          </div>
        </div>
      )}

      {/* Recent Transactions */}
      {analytics.recentTransactions && analytics.recentTransactions.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Recent Transactions</h3>
          <div className="space-y-2">
            {analytics.recentTransactions.slice(0, 5).map((transaction, idx) => (
              <div key={idx} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                <div className="flex-1">
                  <p className="text-xs font-medium text-slate-900">{transaction.description}</p>
                  <p className="text-xs text-slate-500">{transaction.category}</p>
                </div>
                <span className={`text-xs font-semibold ${
                  transaction.type === 'income' ? 'text-emerald-600' : 'text-rose-600'
                }`}>
                  {transaction.type === 'income' ? '+' : '-'}₹{transaction.amount?.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upcoming Tasks */}
      {analytics.upcomingTasks && analytics.upcomingTasks.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="text-blue-600" size={16} />
            <h3 className="text-sm font-semibold text-slate-900">Upcoming Tasks</h3>
          </div>
          <div className="space-y-2">
            {analytics.upcomingTasks.slice(0, 4).map((task, idx) => (
              <div key={idx} className="flex items-start gap-2 py-2 border-b border-slate-100 last:border-0">
                <div className="mt-0.5 h-2 w-2 rounded-full bg-blue-500 shrink-0" />
                <div className="flex-1">
                  <p className="text-xs font-medium text-slate-900">{task.title}</p>
                  <p className="text-xs text-slate-500">{task.dueDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI Recommendations */}
      {recommendations.length > 0 && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6">
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="text-emerald-700" size={16} />
            <h3 className="text-sm font-semibold text-emerald-900">AI Recommendations</h3>
          </div>
          <div className="space-y-2">
            {recommendations.slice(0, 3).map((rec, idx) => (
              <div key={idx} className="rounded-lg bg-white p-3">
                <p className="text-xs font-medium text-slate-900">{rec.title}</p>
                <p className="text-xs text-slate-600 mt-1">{rec.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Alerts */}
      {alerts.length > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="text-amber-700" size={16} />
            <h3 className="text-sm font-semibold text-amber-900">Alerts</h3>
          </div>
          <div className="space-y-2">
            {alerts.slice(0, 3).map((alert, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <div className={`mt-1 h-2 w-2 rounded-full shrink-0 ${
                  alert.priority === 'high' ? 'bg-red-500' :
                  alert.priority === 'medium' ? 'bg-amber-500' :
                  'bg-blue-500'
                }`} />
                <div className="flex-1">
                  <p className="text-xs font-medium text-amber-900">{alert.title}</p>
                  <p className="text-xs text-amber-700 mt-0.5">{alert.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Insights */}
      {insights.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Insights</h3>
          <div className="space-y-2">
            {insights.slice(0, 4).map((insight, idx) => (
              <div key={insight.type || idx} className="flex items-start gap-2">
                <div className={`mt-1 h-2 w-2 rounded-full shrink-0 ${
                  insight.priority === 'high' ? 'bg-red-500' :
                  insight.priority === 'medium' ? 'bg-amber-500' :
                  'bg-blue-500'
                }`} />
                <div className="flex-1">
                  <p className="text-xs font-medium text-slate-900">{insight.title}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{insight.message}</p>
                </div>
                <span className={`text-xs ${
                  insight.trend === 'up' ? 'text-emerald-600' :
                  insight.trend === 'down' ? 'text-red-600' :
                  'text-slate-600'
                }`}>
                  {insight.trend === 'up' ? <ArrowUpRight size={14} /> :
                   insight.trend === 'down' ? <ArrowDownRight size={14} /> :
                   <span>→</span>}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const InsightsPanelSkeleton = () => (
  <div className="space-y-4">
    {[1, 2, 3, 4, 5, 6].map((i) => (
      <div key={i} className="rounded-xl border border-slate-200 bg-white p-6 animate-pulse">
        <div className="h-4 bg-slate-200 rounded w-1/2 mb-3"></div>
        <div className="h-8 bg-slate-200 rounded w-3/4 mb-2"></div>
        <div className="h-2 bg-slate-200 rounded w-full"></div>
      </div>
    ))}
  </div>
);