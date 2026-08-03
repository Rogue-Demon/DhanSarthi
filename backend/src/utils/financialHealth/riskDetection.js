/**
 * Financial Risk and Strength Detection Engine
 *
 * Detects financial risks and positive habits based on computed metrics.
 * Each detector is a pure function returning an array of findings.
 * Findings are designed to be consumed by AI, dashboards, and recommendations.
 */

/**
 * Detect financial risks from computed metrics.
 * Returns array of { type, severity, message, metric } objects.
 *
 * severity: 'low' | 'medium' | 'high' | 'critical'
 */
export const detectRisks = (metrics) => {
  const risks = [];

  // Overspending
  if (metrics.expenseRatio > 80) {
    risks.push({
      type: 'OVERSPENDING',
      severity: metrics.expenseRatio > 90 ? 'critical' : 'high',
      message: `You are spending ${metrics.expenseRatio}% of your income. This leaves very little for savings.`,
      metric: 'expenseRatio',
      value: metrics.expenseRatio,
    });
  }

  // No active savings goal
  if (!metrics.hasGoal) {
    risks.push({
      type: 'NO_SAVINGS_GOAL',
      severity: 'medium',
      message: 'You have not set any financial savings goal. Goals help you stay motivated and track progress.',
      metric: 'hasGoal',
      value: false,
    });
  }

  // Low savings rate
  if (metrics.savingsRatio < 10) {
    risks.push({
      type: 'LOW_SAVINGS_RATE',
      severity: metrics.savingsRatio <= 0 ? 'critical' : 'high',
      message: `Your savings rate is only ${metrics.savingsRatio}%. Aim for at least 20% of your income.`,
      metric: 'savingsRatio',
      value: metrics.savingsRatio,
    });
  }

  // Budget exceeded
  if (metrics.budgetUtilization > 100) {
    risks.push({
      type: 'BUDGET_EXCEEDED',
      severity: metrics.budgetUtilization > 120 ? 'high' : 'medium',
      message: `Your spending exceeds your budget by ${metrics.budgetUtilization - 100}%. Review your expenses.`,
      metric: 'budgetUtilization',
      value: metrics.budgetUtilization,
    });
  }

  // Upcoming education fee
  if (metrics.hasUpcomingEducationFee) {
    risks.push({
      type: 'UPCOMING_EDUCATION_FEE',
      severity: 'medium',
      message: `An education fee of ₹${metrics.upcomingFeeAmount?.toLocaleString() || 'N/A'} is due soon. Plan your finances accordingly.`,
      metric: 'upcomingFeeAmount',
      value: metrics.upcomingFeeAmount,
    });
  }

  // High expense ratio
  if (metrics.expenseRatio >= 70 && metrics.expenseRatio <= 80) {
    risks.push({
      type: 'HIGH_EXPENSE_RATIO',
      severity: 'medium',
      message: `Your expense ratio is ${metrics.expenseRatio}%. Consider reducing non-essential spending.`,
      metric: 'expenseRatio',
      value: metrics.expenseRatio,
    });
  }

  // No emergency fund
  if (!metrics.hasEmergencyFund) {
    risks.push({
      type: 'NO_EMERGENCY_FUND',
      severity: 'high',
      message: 'You have no emergency fund. Aim to save enough to cover 3 months of essential expenses.',
      metric: 'hasEmergencyFund',
      value: false,
    });
  }

  // No budget tracking
  if (!metrics.hasBudgetData) {
    risks.push({
      type: 'NO_BUDGET_TRACKING',
      severity: 'low',
      message: 'Start tracking your monthly budget to understand your spending patterns better.',
      metric: 'hasBudgetData',
      value: false,
    });
  }

  return risks;
};

/**
 * Detect financial strengths/positive habits from computed metrics.
 * Returns array of { type, severity, message, metric } objects.
 *
 * severity: 'low' | 'medium' | 'high'
 */
export const detectStrengths = (metrics) => {
  const strengths = [];

  // Excellent savings
  if (metrics.savingsRatio >= 30) {
    strengths.push({
      type: 'EXCELLENT_SAVINGS',
      severity: metrics.savingsRatio >= 40 ? 'high' : 'medium',
      message: `You are saving ${metrics.savingsRatio}% of your income. Outstanding saving habit!`,
      metric: 'savingsRatio',
      value: metrics.savingsRatio,
    });
  }

  // Consistent budget
  if (metrics.budgetUtilization > 0 && metrics.budgetUtilization <= 90) {
    strengths.push({
      type: 'CONSISTENT_BUDGET',
      severity: metrics.budgetUtilization >= 70 ? 'high' : 'medium',
      message: `You are using ${metrics.budgetUtilization}% of your budget effectively. Great budget discipline.`,
      metric: 'budgetUtilization',
      value: metrics.budgetUtilization,
    });
  }

  // Goal progress
  if (metrics.goalCompletion >= 50) {
    strengths.push({
      type: 'GOAL_PROGRESS',
      severity: metrics.goalCompletion >= 75 ? 'high' : 'medium',
      message: `You have completed ${metrics.goalCompletion}% of your financial goal. Keep going!`,
      metric: 'goalCompletion',
      value: metrics.goalCompletion,
    });
  }

  // Healthy spending
  if (metrics.expenseRatio <= 50) {
    strengths.push({
      type: 'HEALTHY_SPENDING',
      severity: metrics.expenseRatio <= 30 ? 'high' : 'medium',
      message: `Your expense ratio of ${metrics.expenseRatio}% shows disciplined spending habits.`,
      metric: 'expenseRatio',
      value: metrics.expenseRatio,
    });
  }

  // Financial discipline (savings + low expenses)
  if (metrics.savingsRatio >= 20 && metrics.expenseRatio <= 65) {
    strengths.push({
      type: 'FINANCIAL_DISCIPLINE',
      severity: 'high',
      message: 'You are balancing savings and expenses well. Excellent financial discipline!',
      metric: 'savingsRatio',
      value: metrics.savingsRatio,
    });
  }

  return strengths;
};