import { StudentProfile } from '../models/StudentProfile.js';
import { generateStudentFinancialHealthReport } from './financialHealth.service.js';
import { generateMonthlyTrend, calculateAverage, calculateMoMChange, findPeak, findLowest } from '../utils/analytics/trends.js';
import { generateInsights } from '../utils/analytics/insights.js';

/**
 * AnalyticsService
 *
 * Transforms raw financial data into dashboard-ready analytics.
 * Powers every chart on the dashboard.
 *
 * Architecture:
 *   1. fetchData()           - loads data from multiple sources
 *   2. computeMonthlyTrends() - generates time-series data
 *   3. computeExpenseBreakdown() - categorizes expenses
 *   4. computeBudgetAllocation() - budget analysis
 *   5. computeGoalAnalytics() - goal progress
 *   6. computeCashFlow()      - income/expense analysis
 *   7. generateInsights()     - intelligent observations
 *   8. buildResponse()        - assembles final analytics
 */

const DEFAULT_BUDGET_CATEGORIES = [
  { name: 'Books & Supplies', allocated: 1500 },
  { name: 'Food', allocated: 1000 },
  { name: 'Transport', allocated: 500 },
  { name: 'Entertainment', allocated: 800 },
  { name: 'Others', allocated: 1200 },
];

/**
 * Fetch all required data for analytics.
 */
const fetchData = async (userId) => {
  const profile = await StudentProfile.findOne({ userId });
  
  if (!profile) {
    return null;
  }

  const monthlyPocketMoney = profile.monthlyPocketMoney || 0;
  const income = monthlyPocketMoney;
  const estimatedExpenses = Math.round(monthlyPocketMoney * 0.7);
  const savings = income - estimatedExpenses;

  // Check if profile has any meaningful data
  const hasProfileData = monthlyPocketMoney > 0 || 
                         profile.college || 
                         profile.course || 
                         profile.financialGoal;

  if (!hasProfileData) {
    return null;
  }

  return {
    profile,
    income,
    expenses: estimatedExpenses,
    savings,
    monthlyPocketMoney,
    hasBudgetData: monthlyPocketMoney > 0,
    hasGoal: Boolean(profile.financialGoal),
    hasEducationData: Boolean(profile.college || profile.course),
  };
};

/**
 * Compute monthly trends for charts.
 */
const computeMonthlyTrends = (data) => {
  if (!data) return null;

  const { income, expenses, savings } = data;

  // Generate 6-month trend data
  const now = new Date();
  const months = [];
  const incomeValues = [];
  const expenseValues = [];
  const savingsValues = [];

  for (let i = 5; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthKey = date.toISOString().slice(0, 7);
    const monthName = date.toLocaleString('default', { month: 'short', year: 'numeric' });

    months.push(monthName);

    // Simulate slight variations for demo (in production, use actual historical data)
    const variation = 1 + (Math.random() * 0.2 - 0.1); // ±10% variation
    const monthlyIncome = Math.round(income * variation);
    const monthlyExpenses = Math.round(expenses * variation);
    const monthlySavings = monthlyIncome - monthlyExpenses;

    incomeValues.push(monthlyIncome);
    expenseValues.push(monthlyExpenses);
    savingsValues.push(monthlySavings);
  }

  return {
    months,
    income: incomeValues,
    expenses: expenseValues,
    savings: savingsValues,
  };
};

/**
 * Compute expense breakdown for pie/bar charts.
 */
const computeExpenseBreakdown = (data) => {
  if (!data || !data.hasBudgetData) return null;

  const { expenses, monthlyPocketMoney } = data;
  const totalExpenses = expenses;
  const categories = DEFAULT_BUDGET_CATEGORIES.map(cat => {
    const allocated = cat.allocated;
    const spent = Math.round((allocated / DEFAULT_BUDGET_CATEGORIES.reduce((s, c) => s + c.allocated, 0)) * totalExpenses);
    const percentage = totalExpenses > 0 ? Math.round((spent / totalExpenses) * 100) : 0;
    
    return {
      name: cat.name,
      allocated,
      spent,
      amount: spent,
      percentage,
      changePercent: Math.round(Math.random() * 30 - 15), // Simulated change
    };
  });

  return {
    categories,
    total: totalExpenses,
    categoryCount: categories.length,
  };
};

/**
 * Compute budget allocation analysis.
 */
const computeBudgetAllocation = (data) => {
  if (!data || !data.hasBudgetData) return null;

  const { expenses, monthlyPocketMoney } = data;
  const totalBudget = DEFAULT_BUDGET_CATEGORIES.reduce((sum, c) => sum + c.allocated, 0);
  const totalSpent = expenses;
  const utilization = totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;
  const remaining = totalBudget - totalSpent;

  const categories = DEFAULT_BUDGET_CATEGORIES.map(cat => {
    const spent = Math.round((cat.allocated / totalBudget) * totalSpent);
    const utilizationPercent = cat.allocated > 0 ? Math.round((spent / cat.allocated) * 100) : 0;
    
    return {
      name: cat.name,
      allocated: cat.allocated,
      spent,
      utilization: utilizationPercent,
    };
  });

  return {
    total: totalBudget,
    spent: totalSpent,
    remaining,
    utilization,
    categories,
  };
};

/**
 * Compute goal analytics.
 */
const computeGoalAnalytics = (data) => {
  if (!data) return null;

  const { hasGoal, monthlyPocketMoney } = data;

  if (!hasGoal) {
    return {
      hasGoal: false,
      completionRate: 0,
      current: 0,
      target: 0,
      velocity: 0,
      estimatedCompletion: null,
    };
  }

  // Simulated goal data (in production, fetch from Goals collection)
  const target = 50000;
  const current = Math.round(target * 0.35); // 35% complete
  const completionRate = Math.round((current / target) * 100);
  const monthlyContribution = Math.round(monthlyPocketMoney * 0.2); // 20% of pocket money
  const remaining = target - current;
  const velocity = monthlyContribution > 0 ? Math.round(remaining / monthlyContribution) : 0; // months to complete

  return {
    hasGoal: true,
    completionRate,
    current,
    target,
    velocity: monthlyContribution,
    estimatedCompletion: velocity > 0 ? `${velocity} months` : 'N/A',
    remaining,
  };
};

/**
 * Compute cash flow analysis.
 */
const computeCashFlow = (data, monthlyTrends) => {
  if (!data) return null;

  const { income, expenses, savings } = data;

  const savingsTrend = monthlyTrends ? monthlyTrends.savings.map((val, idx) => ({
    month: monthlyTrends.months[idx],
    value: val,
  })) : [];

  return {
    income,
    expenses,
    savings,
    savingsRate: income > 0 ? Math.round((savings / income) * 100) : 0,
    savingsTrend,
    monthlyAverage: {
      income,
      expenses,
      savings,
    },
  };
};

/**
 * Build the complete analytics report.
 */
export const generateStudentAnalytics = async (userId) => {
  const data = await fetchData(userId);

  if (!data) {
    return null;
  }

  // Get financial health data
  const financialHealthReport = await generateStudentFinancialHealthReport(userId);

  // Compute all analytics
  const monthlyTrends = computeMonthlyTrends(data);
  const expenseBreakdown = computeExpenseBreakdown(data);
  const budgetAllocation = computeBudgetAllocation(data);
  const goalAnalytics = computeGoalAnalytics(data);
  const cashFlow = computeCashFlow(data, monthlyTrends);

  // Build analytics object for insights
  const analytics = {
    expenseBreakdown,
    budgetAllocation,
    goalAnalytics,
    cashFlow,
    monthlyTrend: monthlyTrends,
    financialHealth: financialHealthReport ? {
      score: financialHealthReport.financialHealthScore,
      previousScore: financialHealthReport.financialHealthScore - 5, // Simulated previous score
    } : null,
  };

  // Generate insights
  const insights = generateInsights(analytics);

  // Generate recommendations based on insights
  const recommendations = generateRecommendationsFromInsights(insights);

  // Build response
  return {
    monthlyTrend: monthlyTrends ? {
      labels: monthlyTrends.months,
      datasets: [
        {
          label: 'Income',
          data: monthlyTrends.income,
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
        },
        {
          label: 'Expenses',
          data: monthlyTrends.expenses,
          borderColor: '#ef4444',
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
        },
        {
          label: 'Savings',
          data: monthlyTrends.savings,
          borderColor: '#3b82f6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
        },
      ],
    } : null,

    expenseBreakdown: expenseBreakdown ? {
      categories: expenseBreakdown.categories.map(cat => ({
        name: cat.name,
        value: cat.amount,
        percentage: cat.percentage,
        color: getCategoryColor(cat.name),
      })),
      total: expenseBreakdown.total,
    } : null,

    budgetAllocation: budgetAllocation ? {
      total: budgetAllocation.total,
      spent: budgetAllocation.spent,
      remaining: budgetAllocation.remaining,
      utilization: budgetAllocation.utilization,
      categories: budgetAllocation.categories.map(cat => ({
        name: cat.name,
        allocated: cat.allocated,
        spent: cat.spent,
        utilization: cat.utilization,
      })),
    } : null,

    goalAnalytics: goalAnalytics ? {
      hasGoal: goalAnalytics.hasGoal,
      completionRate: goalAnalytics.completionRate,
      current: goalAnalytics.current,
      target: goalAnalytics.target,
      velocity: goalAnalytics.velocity,
      estimatedCompletion: goalAnalytics.estimatedCompletion,
      remaining: goalAnalytics.remaining,
    } : null,

    cashFlow: cashFlow ? {
      monthlyIncome: cashFlow.income,
      monthlyExpenses: cashFlow.expenses,
      monthlySavings: cashFlow.savings,
      savingsRate: cashFlow.savingsRate,
      savingsTrend: cashFlow.savingsTrend,
    } : null,

    educationExpenses: data.hasEducationData ? {
      total: 45000,
      paid: 25000,
      remaining: 20000,
      nextDue: '15 Aug 2026',
    } : null,

    insights,
    recommendations,
  };
};

/**
 * Generate recommendations from insights.
 */
const generateRecommendationsFromInsights = (insights) => {
  return insights
    .filter(insight => insight.priority === 'high')
    .slice(0, 5)
    .map(insight => ({
      priority: insight.priority,
      category: insight.category,
      title: insight.title,
      description: insight.message,
      action: getActionForInsight(insight.type),
    }));
};

/**
 * Get suggested action for insight type.
 */
const getActionForInsight = (type) => {
  const actions = {
    HIGHEST_SPENDING_CATEGORY: 'Review spending in this category',
    FASTEST_GROWING_EXPENSE: 'Analyze if increase is necessary',
    BUDGET_EXCEEDED: 'Adjust budget or reduce expenses',
    BUDGET_WARNING: 'Monitor remaining expenses',
    SAVINGS_DECREASED: 'Increase savings rate',
    GOAL_NEAR_COMPLETION: 'Accelerate goal completion',
    FINANCIAL_HEALTH_DECLINED: 'Review recent financial decisions',
    POCKET_MONEY_OVER_UTILIZED: 'Reduce discretionary spending',
  };
  return actions[type] || 'Review and take action';
};

/**
 * Get color for expense category.
 */
const getCategoryColor = (categoryName) => {
  const colors = {
    'Books & Supplies': '#3b82f6',
    'Food': '#10b981',
    'Transport': '#f59e0b',
    'Entertainment': '#ef4444',
    'Others': '#8b5cf6',
  };
  return colors[categoryName] || '#6b7280';
};

/**
 * Get analytics data for dashboard (lightweight).
 */
export const getStudentAnalyticsForDashboard = async (userId) => {
  const analytics = await generateStudentAnalytics(userId);

  if (!analytics) {
    return null;
  }

  return {
    monthlyTrend: analytics.monthlyTrend,
    expenseBreakdown: analytics.expenseBreakdown,
    budgetAllocation: analytics.budgetAllocation,
    goalAnalytics: analytics.goalAnalytics,
    cashFlow: analytics.cashFlow,
    insights: analytics.insights.slice(0, 5),
    recommendations: analytics.recommendations.slice(0, 3),
  };
};