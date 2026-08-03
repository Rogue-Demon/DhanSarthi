import { User, Wallet, TrendingUp, Target, AlertTriangle, CheckCircle } from 'lucide-react';

export const FinancialSummaryPanel = ({ data, isLoading }) => {
  if (isLoading) {
    return <FinancialSummarySkeleton />;
  }

  if (!data) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <p className="text-sm text-slate-600">No financial data available</p>
      </div>
    );
  }

  const {
    profile = {},
    financialHealth = {},
    cashFlow = {},
    goals = {},
    budget = {},
    risk = {},
  } = data;

  return (
    <div className="space-y-4">
      {/* Profile Section */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-2xl font-bold text-emerald-700">
            {profile.name?.[0]?.toUpperCase() || 'S'}
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-slate-900">{profile.name || 'Student'}</h3>
            <p className="text-sm text-slate-600">{profile.email || 'student@example.com'}</p>
            {profile.college && (
              <p className="mt-1 text-xs text-slate-500">{profile.college}</p>
            )}
          </div>
        </div>

        {/* Profile Completion */}
        {profile.completionPercentage !== undefined && (
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Profile Completion</span>
              <span className="font-semibold text-slate-900">{profile.completionPercentage}%</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                style={{ width: `${profile.completionPercentage}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Financial Health Score */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-600">Financial Health Score</p>
            <p className="mt-1 text-3xl font-bold text-slate-900">
              {financialHealth.score || 0}
              <span className="text-lg text-slate-500">/100</span>
            </p>
          </div>
          <div className={`flex h-12 w-12 items-center justify-center rounded-full ${
            (financialHealth.score || 0) >= 70 ? 'bg-emerald-100 text-emerald-700' :
            (financialHealth.score || 0) >= 40 ? 'bg-amber-100 text-amber-700' :
            'bg-red-100 text-red-700'
          }`}>
            <TrendingUp size={24} />
          </div>
        </div>
        {financialHealth.level && (
          <p className="mt-2 text-xs text-slate-600 capitalize">{financialHealth.level}</p>
        )}
      </div>

      {/* Pocket Money Summary */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-2 mb-4">
          <Wallet className="text-emerald-600" size={20} />
          <h4 className="text-sm font-semibold text-slate-900">Pocket Money</h4>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm text-slate-600">Total</span>
            <span className="text-sm font-semibold text-slate-900">₹{(cashFlow.monthlyIncome || 0).toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-slate-600">Spent</span>
            <span className="text-sm font-semibold text-rose-600">₹{(cashFlow.monthlyExpenses || 0).toLocaleString()}</span>
          </div>
          <div className="flex justify-between border-t border-slate-100 pt-2">
            <span className="text-sm font-medium text-slate-700">Remaining</span>
            <span className="text-sm font-bold text-emerald-600">
              ₹{((cashFlow.monthlyIncome || 0) - (cashFlow.monthlyExpenses || 0)).toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Budget Usage */}
      {budget && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-semibold text-slate-900">Budget Usage</h4>
            <span className="text-xs text-slate-600">{budget.utilization || 0}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                (budget.utilization || 0) > 90 ? 'bg-red-500' :
                (budget.utilization || 0) > 70 ? 'bg-amber-500' :
                'bg-emerald-500'
              }`}
              style={{ width: `${Math.min(budget.utilization || 0, 100)}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-slate-600">
            ₹{(budget.remaining || 0).toLocaleString()} remaining
          </p>
        </div>
      )}

      {/* Goal Progress */}
      {goals && goals.hasGoal && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 mb-3">
            <Target className="text-blue-600" size={20} />
            <h4 className="text-sm font-semibold text-slate-900">Goal Progress</h4>
          </div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl font-bold text-slate-900">{goals.completionRate || 0}%</span>
            <span className="text-xs text-slate-600">Complete</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-100 mb-3">
            <div
              className="h-full rounded-full bg-blue-500 transition-all duration-500"
              style={{ width: `${goals.completionRate || 0}%` }}
            />
          </div>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-600">Current</span>
              <span className="font-semibold text-slate-900">₹{(goals.current || 0).toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Target</span>
              <span className="font-semibold text-slate-900">₹{(goals.target || 0).toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}

      {/* Upcoming Fee */}
      {profile.upcomingFee && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-amber-600 mt-0.5" size={18} />
            <div className="flex-1">
              <p className="text-sm font-semibold text-amber-900">Upcoming Fee</p>
              <p className="mt-1 text-xs text-amber-700">{profile.upcomingFee.description}</p>
              <p className="mt-1 text-sm font-bold text-amber-900">₹{profile.upcomingFee.amount?.toLocaleString()}</p>
              <p className="text-xs text-amber-600">Due: {profile.upcomingFee.dueDate}</p>
            </div>
          </div>
        </div>
      )}

      {/* Risk Level */}
      {risk.level && (
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Risk Level</span>
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${
              risk.level === 'low' ? 'bg-emerald-100 text-emerald-700' :
              risk.level === 'medium' ? 'bg-amber-100 text-amber-700' :
              'bg-red-100 text-red-700'
            }`}>
              {risk.level.toUpperCase()}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

const FinancialSummarySkeleton = () => (
  <div className="space-y-4">
    {[1, 2, 3, 4, 5].map((i) => (
      <div key={i} className="rounded-xl border border-slate-200 bg-white p-6 animate-pulse">
        <div className="h-4 bg-slate-200 rounded w-3/4 mb-3"></div>
        <div className="h-8 bg-slate-200 rounded w-1/2 mb-2"></div>
        <div className="h-2 bg-slate-200 rounded w-full"></div>
      </div>
    ))}
  </div>
);