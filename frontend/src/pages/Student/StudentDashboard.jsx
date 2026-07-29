import { useEffect, useState } from 'react';
import { EmptyState } from '../../components/common/EmptyState/EmptyState';
import { Loader } from '../../components/common/Loader/Loader';
import { dashboardService } from '../../services/dashboardService';

export const StudentDashboard = () => {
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

      {/* Savings Progress */}
      {dashboardData?.savingsProgress && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Savings Progress</h2>
          <div className="mt-4">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">₹{dashboardData.savingsProgress.current.toLocaleString()}</span>
              <span className="text-slate-600">Target: ₹{dashboardData.savingsProgress.target.toLocaleString()}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-500"
                style={{ width: `${dashboardData.savingsProgress.percentage}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Pocket Money Summary */}
      {dashboardData?.pocketMoneySummary && (
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-medium text-slate-500">Monthly Pocket Money</p>
            <p className="mt-1 text-xl font-bold text-slate-900">
              ₹{dashboardData.pocketMoneySummary.monthly.toLocaleString()}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-medium text-slate-500">Spent</p>
            <p className="mt-1 text-xl font-bold text-rose-600">
              ₹{dashboardData.pocketMoneySummary.spent.toLocaleString()}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-medium text-slate-500">Remaining</p>
            <p className="mt-1 text-xl font-bold text-emerald-600">
              ₹{dashboardData.pocketMoneySummary.remaining.toLocaleString()}
            </p>
          </div>
        </div>
      )}

      {/* Monthly Budget */}
      {dashboardData?.monthlyBudget && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Monthly Budget</h2>
          <div className="mt-4 space-y-3">
            {dashboardData.monthlyBudget.categories.map((category) => (
              <div key={category.name}>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">{category.name}</span>
                  <span className="text-slate-600">
                    ₹{category.spent.toLocaleString()} / ₹{category.allocated.toLocaleString()}
                  </span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width: `${Math.min((category.spent / category.allocated) * 100, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education Finance */}
      {dashboardData?.educationFinance && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Education Finance</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-xs font-medium text-slate-500">Total Fees</p>
              <p className="mt-1 text-xl font-bold text-slate-900">
                ₹{dashboardData.educationFinance.totalFees.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Paid</p>
              <p className="mt-1 text-xl font-bold text-emerald-600">
                ₹{dashboardData.educationFinance.paid.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Remaining</p>
              <p className="mt-1 text-xl font-bold text-rose-600">
                ₹{dashboardData.educationFinance.remaining.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Upcoming Fees */}
      {dashboardData?.upcomingFees && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Upcoming Fees</h2>
          <div className="mt-4 space-y-3">
            {dashboardData.upcomingFees.map((fee) => (
              <div key={fee.name} className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                <div>
                  <p className="font-semibold text-slate-900">{fee.name}</p>
                  <p className="text-sm text-slate-600">Due: {fee.dueDate}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900">₹{fee.amount.toLocaleString()}</p>
                  <span className="text-xs text-amber-600">{fee.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Learning Progress */}
      {dashboardData?.learningProgress && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Learning Progress</h2>
          <div className="mt-4">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">{dashboardData.learningProgress.completed}% Complete</span>
              <span className="text-slate-600">
                {dashboardData.learningProgress.inProgress} courses in progress
              </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-500"
                style={{ width: `${dashboardData.learningProgress.completed}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* AI Tip */}
      {dashboardData?.aiTip && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6">
          <h2 className="text-lg font-bold text-emerald-900">AI Financial Tip</h2>
          <p className="mt-2 text-sm text-emerald-800">{dashboardData.aiTip}</p>
        </div>
      )}

      {/* Quick Actions */}
      {dashboardData?.quickActions && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Quick Actions</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
