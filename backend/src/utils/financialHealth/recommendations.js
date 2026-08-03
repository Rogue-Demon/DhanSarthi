/**
 * Financial Recommendation Engine (Rule-based, no AI)
 *
 * Generates actionable recommendations based on detected risks,
 * strengths, and computed metrics.
 *
 * Each recommendation has:
 *   - priority: 'high' | 'medium' | 'low'
 *   - category: The area the recommendation addresses
 *   - title: Short action title
 *   - description: Detailed guidance
 *   - impact: Expected positive outcome
 */

export const generateRecommendations = (metrics, risks, strengths) => {
  const recommendations = [];

  // --- Based on risks ---

  for (const risk of risks) {
    switch (risk.type) {
      case 'OVERSPENDING':
        recommendations.push({
          priority: risk.severity === 'critical' ? 'high' : 'medium',
          category: 'expenses',
          title: 'Reduce Your Expenses',
          description: `Your expenses are ${metrics.expenseRatio}% of your income. Try to cut non-essential spending by ₹${Math.round((metrics.income || 0) * 0.1).toLocaleString()} per month.`,
          impact: 'Improve savings rate and reduce financial stress',
        });
        break;

      case 'NO_SAVINGS_GOAL':
        recommendations.push({
          priority: 'medium',
          category: 'goals',
          title: 'Set a Savings Goal',
          description: 'Define a clear financial goal (e.g., buy a laptop, save for a trip). A target gives you motivation and a way to measure progress.',
          impact: 'Focused saving with measurable outcomes',
        });
        break;

      case 'LOW_SAVINGS_RATE':
        recommendations.push({
          priority: 'high',
          category: 'savings',
          title: 'Increase Monthly Savings',
          description: `Your current savings rate is only ${metrics.savingsRatio}%. Try to save at least ₹${Math.round((metrics.income || 0) * 0.2).toLocaleString()} (20%) each month.`,
          impact: 'Build financial security and achieve goals faster',
        });
        break;

      case 'BUDGET_EXCEEDED':
        recommendations.push({
          priority: 'high',
          category: 'budget',
          title: 'Review and Adjust Your Budget',
          description: `Your spending exceeds your budget by ${metrics.budgetUtilization - 100}%. Track every expense for a week and identify areas to cut back.`,
          impact: 'Regain control over your spending',
        });
        break;

      case 'UPCOMING_EDUCATION_FEE':
        recommendations.push({
          priority: 'high',
          category: 'education',
          title: 'Plan for Upcoming Education Fee',
          description: `An education fee of ₹${metrics.upcomingFeeAmount?.toLocaleString() || 'N/A'} is due. Start setting aside money now to avoid last-minute financial pressure.`,
          impact: 'Avoid late fees and financial stress',
        });
        break;

      case 'HIGH_EXPENSE_RATIO':
        recommendations.push({
          priority: 'medium',
          category: 'expenses',
          title: 'Reduce Non-Essential Spending',
          description: 'Identify discretionary expenses like entertainment, dining out, and subscriptions. Cutting back by 10% can significantly boost your savings.',
          impact: 'Lower expense ratio and increase disposable income',
        });
        break;

      case 'NO_EMERGENCY_FUND':
        recommendations.push({
          priority: 'high',
          category: 'savings',
          title: 'Build an Emergency Fund',
          description: 'Start saving a small amount each month for emergencies. Aim for at least ₹10,000 as your first milestone, then build to 3 months of essential expenses.',
          impact: 'Financial safety net for unexpected situations',
        });
        break;

      case 'NO_BUDGET_TRACKING':
        recommendations.push({
          priority: 'low',
          category: 'budget',
          title: 'Start Tracking Your Budget',
          description: 'Use the budget feature to track your spending. Knowing where your money goes is the first step to better financial health.',
          impact: 'Better awareness and control over finances',
        });
        break;
    }
  }

  // --- Based on strengths (reinforce good habits) ---

  for (const strength of strengths) {
    switch (strength.type) {
      case 'EXCELLENT_SAVINGS':
        recommendations.push({
          priority: 'low',
          category: 'savings',
          title: 'Maintain Current Savings Habit',
          description: `You are saving ${metrics.savingsRatio}% of your income — well above the recommended 20%. Keep up the great work!`,
          impact: 'Continue building wealth and financial security',
        });
        break;

      case 'CONSISTENT_BUDGET':
        recommendations.push({
          priority: 'low',
          category: 'budget',
          title: 'Maintain Current Budget Discipline',
          description: 'Your budget utilization shows excellent discipline. Stick with your current approach.',
          impact: 'Sustained financial control',
        });
        break;

      case 'GOAL_PROGRESS':
        recommendations.push({
          priority: 'low',
          category: 'goals',
          title: 'Complete Your Financial Goal Faster',
          description: `You\'re ${metrics.goalCompletion}% toward your goal. Consider increasing your monthly contribution to reach it even sooner.`,
          impact: 'Achieve your goal ahead of schedule',
        });
        break;

      case 'FINANCIAL_DISCIPLINE':
        recommendations.push({
          priority: 'low',
          category: 'general',
          title: 'Avoid Unnecessary Purchases',
          description: 'Your strong financial discipline is commendable. Continue making mindful spending decisions.',
          impact: 'Long-term financial stability',
        });
        break;
    }
  }

  // --- General recommendations based on metrics ---

  if (metrics.savingsRatio > 0 && metrics.savingsRatio < 15) {
    // Only add if not already covered by risk-based recommendation
    const hasSavingsRec = recommendations.some((r) => r.category === 'savings' && r.title.includes('Increase'));
    if (!hasSavingsRec) {
      recommendations.push({
        priority: 'medium',
        category: 'savings',
        title: 'Increase Monthly Savings',
        description: `Aim to save at least 20% of your monthly income (currently ${metrics.savingsRatio}%). Small increases add up over time.`,
        impact: 'Build a stronger financial foundation',
      });
    }
  }

  // Deduplicate by title
  const seen = new Set();
  return recommendations.filter((rec) => {
    const key = rec.title.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};