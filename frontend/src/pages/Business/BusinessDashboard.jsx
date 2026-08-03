
import { useEffect, useState } from 'react';
import { EmptyState } from '../../components/common/EmptyState/EmptyState';
import { Loader } from '../../components/common/Loader/Loader';
import { dashboardService } from '../../services/dashboardService';

export const BusinessDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await dashboardService.getDashboard();
        setDashboardData(response.data.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (isLoading) return <Loader fullPage label="Loading your dashboard" />;
  if (error) return <EmptyState description={error} title="Error loading dashboard" />;

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Welcome{dashboardData?.welcome?.name ? `, ${dashboardData.welcome.name}` : ''}!
        </h1>
        <p className="mt-1 text-sm text-slate-600">{dashboardData?.welcome?.message}</p>
      </div>

      {/* Revenue & Expense Analytics */}
      {dashboardData?.revenueAnalytics && dashboardData?.expenseAnalytics && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">Revenue Analytics</h2>
            <div className="mt-4">
              <p className="text-2xl font-bold text-slate-900">
                ₹{dashboardData.revenueAnalytics.monthly.toLocaleString()}
              </p>
              <p className={`mt-1 text-sm font-semibold ${dashboardData.revenueAnalytics.growth >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                {dashboardData.revenueAnalytics.growth >= 0 ? '+' : ''}{dashboardData.revenueAnalytics.growth}% from last month
              </p>
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">Expense Analytics</h2>
            <div className="mt-4">
              <p className="text-2xl font-bold text-slate-900">
                ₹{dashboardData.expenseAnalytics.monthly.toLocaleString()}
              </p>
              <p className={`mt-1 text-sm font-semibold ${dashboardData.expenseAnalytics.growth >= 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                {dashboardData.expenseAnalytics.growth >= 0 ? '+' : ''}{dashboardData.expenseAnalytics.growth}% from last month
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Cash Flow */}
      {dashboardData?.cashFlow && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Cash Flow</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-xs font-medium text-slate-500">Current Cash Flow</p>
              <p className="mt-1 text-xl font-bold text-slate-900">
                ₹{dashboardData.cashFlow.current.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Inflow</p>
              <p className="mt-1 text-xl font-bold text-emerald-600">
                ₹{dashboardData.cashFlow.inflow.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Outflow</p>
              <p className="mt-1 text-xl font-bold text-rose-600">
                ₹{dashboardData.cashFlow.outflow.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* GST Reminder */}
      {dashboardData?.gstReminder && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
          <h2 className="text-lg font-bold text-amber-900">GST Reminder</h2>
          <div className="mt-2 flex items-center justify-between">
            <div>
              <p className="text-sm text-amber-800">Due Date: {dashboardData.gstReminder.dueDate}</p>
              <p className="text-sm text-amber-800">Amount: ₹{dashboardData.gstReminder.amount.toLocaleString()}</p>
            </div>
            <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${
              dashboardData.gstReminder.status === 'pending' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
            }`}>
              {dashboardData.gstReminder.status}
            </span>
          </div>
        </div>
      )}

      {/* Invoice Summary */}
      {dashboardData?.invoiceSummary && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Invoice Summary</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-4">
            <div>
              <p className="text-xs font-medium text-slate-500">Total Invoices</p>
              <p className="mt-1 text-xl font-bold text-slate-900">{dashboardData.invoiceSummary.total}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Paid</p>
              <p className="mt-1 text-xl font-bold text-emerald-600">{dashboardData.invoiceSummary.paid}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Pending</p>
              <p className="mt-1 text-xl font-bold text-amber-600">{dashboardData.invoiceSummary.pending}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Overdue</p>
              <p className="mt-1 text-xl font-bold text-rose-600">{dashboardData.invoiceSummary.overdue}</p>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs font-medium text-slate-500">Total Amount</p>
            <p className="mt-1 text-xl font-bold text-slate-900">
              ₹{dashboardData.invoiceSummary.totalAmount.toLocaleString()}
            </p>
          </div>
        </div>
      )}

      {/* Business Performance */}
      {dashboardData?.businessPerformance && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Business Performance</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-xs font-medium text-slate-500">Profit Margin</p>
              <p className="mt-1 text-xl font-bold text-slate-900">{dashboardData.businessPerformance.profitMargin}%</p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Growth Rate</p>
              <p className="mt-1 text-xl font-bold text-emerald-600">+{dashboardData.businessPerformance.growthRate}%</p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">YoY Growth</p>
              <p className="mt-1 text-xl font-bold text-emerald-600">+{dashboardData.businessPerformance.yoyGrowth}%</p>
            </div>
          </div>
        </div>
      )}

      {/* AI Insights */}
      {dashboardData?.aiInsights && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">AI Insights</h2>
          <div className="mt-4 space-y-4">
            {dashboardData.aiInsights.map((insight, index) => (
              <div key={index} className="rounded-lg border border-slate-100 p-4">
                <span className="text-xs font-bold text-emerald-600">{insight.priority}</span>
                <h3 className="mt-1 font-semibold text-slate-900">{insight.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{insight.description}</p>
                <p className="mt-2 text-xs font-bold text-emerald-600">{insight.benefit}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      {dashboardData?.quickActions && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Quick Actions</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {dashboardData.quickActions.map((action) => (
              <button
                key={action.name}
                onClick={() => (window.location.href = action.path)}
                className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 p-4 text-center transition hover:border-emerald-200 hover:bg-emerald-50"
              >
                <span className="text-2xl">{action.icon}</span>
                <span className="text-sm font-semibold text-slate-900">{action.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

