import { useEffect, useState } from 'react';
import { EmptyState } from '../../components/common/EmptyState/EmptyState';
import { Loader } from '../../components/common/Loader/Loader';
import { dashboardService } from '../../services/dashboardService';

export const WorkingDashboard = () => {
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

      {/* Financial Health Score */}
      {dashboardData?.financialHealth && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Financial Health Score</h2>
          <div className="mt-4 flex items-center gap-6">
            <div className="relative grid h-32 w-32 place-items-center rounded-full" style={{ background: `conic-gradient(#10b981 0deg ${(dashboardData.financialHealth.score / 100) * 360}deg, #e2e8f0 ${(dashboardData.financialHealth.score / 100) * 360}deg 360deg)` }}>
              <div className="grid h-24 w-24 place-items-center rounded-full bg-white text-center">
                <span className="text-3xl font-extrabold text-slate-900">{dashboardData.financialHealth.score}</span>
              </div>
            </div>
            <div>
              <p className="text-xl font-bold text-slate-900">{dashboardData.financialHealth.rating}</p>
              <p className="mt-1 text-sm text-slate-600">A balanced view of your financial wellbeing.</p>
            </div>
          </div>
          <div className="mt-6 space-y-3">
            {dashboardData.financialHealth.factors.map((factor) => (
              <div key={factor.name}>
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-slate-600">{factor.name}</span>
                  <span className="font-bold text-slate-800">{factor.value}%</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${factor.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Income vs Expense */}
      {dashboardData?.incomeVsExpense && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Income vs Expense</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-4">
            <div>
              <p className="text-xs font-medium text-slate-500">Income</p>
              <p className="mt-1 text-xl font-bold text-emerald-600">
                ₹{dashboardData.incomeVsExpense.monthly.income.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Expense</p>
              <p className="mt-1 text-xl font-bold text-rose-600">
                ₹{dashboardData.incomeVsExpense.monthly.expense.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Savings</p>
              <p className="mt-1 text-xl font-bold text-emerald-600">
                ₹{dashboardData.incomeVsExpense.monthly.savings.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Savings Rate</p>
              <p className="mt-1 text-xl font-bold text-slate-900">
                {dashboardData.incomeVsExpense.monthly.savingsRate}%
              </p>
            </div>
          </div>
        </div>
      )}

      {/* AI Daily Brief */}
      {dashboardData?.aiDailyBrief && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6">
          <h2 className="text-lg font-bold text-emerald-900">AI Daily Brief</h2>
          <div className="mt-2">
            <h3 className="font-semibold text-emerald-900">{dashboardData.aiDailyBrief.title}</h3>
            <p className="mt-1 text-sm text-emerald-800">{dashboardData.aiDailyBrief.description}</p>
            <button className="mt-3 text-sm font-bold text-emerald-700 hover:text-emerald-900">
              {dashboardData.aiDailyBrief.action} →
            </button>
          </div>
        </div>
      )}

      {/* Upcoming Timeline */}
      {dashboardData?.upcomingTimeline && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Upcoming Timeline</h2>
          <div className="mt-4 space-y-4">
            {dashboardData.upcomingTimeline.map((item, index) => (
              <div key={item.title} className="flex gap-3">
                <div className="flex w-12 shrink-0 flex-col items-center">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                    {item.icon}
                  </span>
                  {index < dashboardData.upcomingTimeline.length - 1 && (
                    <span className="my-1 h-8 w-px bg-slate-200" />
                  )}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-x-2">
                    <p className="text-sm font-bold text-slate-800">{item.title}</p>
                    <span className="text-xs font-semibold text-emerald-600">{item.date}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI Recommendations */}
      {dashboardData?.aiRecommendations && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">AI Recommendations</h2>
          <div className="mt-4 space-y-4">
            {dashboardData.aiRecommendations.map((rec, index) => (
              <div key={index} className="rounded-lg border border-slate-100 p-4">
                <span className="text-xs font-bold text-emerald-600">{rec.priority}</span>
                <h3 className="mt-1 font-semibold text-slate-900">{rec.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{rec.description}</p>
                <p className="mt-2 text-xs font-bold text-emerald-600">{rec.benefit}</p>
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
