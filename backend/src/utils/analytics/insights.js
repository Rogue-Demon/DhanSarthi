/**
 * Analytics Insights Generator
 *
 * Generates intelligent observations from financial data.
 * All insights are rule-based (no AI).
 *
 * Each insight has:
 *   - type: unique identifier
 *   - category: 'spending' | 'saving' | 'budget' | 'goal' | 'education' | 'general'
 *   - priority: 'high' | 'medium' | 'low'
 *   - title: Short observation
 *   - message: Detailed insight
 *   - trend: 'up' | 'down' | 'stable'
 */

/**
 * Generate insights from analytics data.
 */
export const generateInsights = (analytics) => {
  const insights = [];
  const { expenseBreakdown, budgetAllocation, goalAnalytics, cashFlow, monthlyTrend, financialHealth } = analytics;

  // --- Expense Insights ---

  if (expenseBreakdown && expenseBreakdown.categories && expenseBreakdown.categories.length > 0) {
    const categories = expenseBreakdown.categories;
    const sorted = [...categories].sort((a, b) => b.amount - a.amount);
    const highest = sorted[0];
    const lowest = sorted[sorted.length - 1];

    // Highest spending category
    if (highest && highest.amount > 0) {
      insights.push({
        type: 'HIGHEST_SPENDING_CATEGORY',
        category: 'spending',
        priority: 'medium',
        title: 'Highest Spending Category',
        message: `${highest.name} is your highest expense at ₹${highest.amount.toLocaleString()} (${highest.percentage}% of total).`,
        trend: 'stable',
      });
    }

    // Lowest spending category
    if (lowest && lowest.amount > 0 && lowest.amount < highest.amount * 0.3) {
      insights.push({
        type: 'LOWEST_SPENDING_CATEGORY',
        category: 'spending',
        priority: 'low',
        title: 'Lowest Spending Category',
        message: `${lowest.name} is your lowest expense at ₹${lowest.amount.toLocaleString()}. Consider if this aligns with your priorities.`,
        trend: 'stable',
      });
    }

    // Fastest growing expense
    if (highest && highest.changePercent && highest.changePercent > 10) {
      insights.push({
        type: 'FASTEST_GROWING_EXPENSE',
        category: 'spending',
        priority: 'high',
        title: 'Fastest Growing Expense',
        message: `${highest.name} expenses increased by ${highest.changePercent}% this month. Review if this increase is necessary.`,
        trend: 'up',
      });
    }

    // Decreasing expense
    const decreasing = categories.find(cat => cat.changePercent && cat.changePercent < -10);
    if (decreasing) {
      insights.push({
        type: 'DECREASING_EXPENSE',
        category: 'spending',
        priority: 'medium',
        title: 'Decreasing Expense',
        message: `${decreasing.name} spending decreased by ${Math.abs(decreasing.changePercent)}%. Great job controlling this category!`,
        trend: 'down',
      });
    }
  }

  // --- Budget Insights ---

  if (budgetAllocation && budgetAllocation.utilization !== undefined) {
    const utilization = budgetAllocation.utilization;

    if (utilization > 100) {
      insights.push({
        type: 'BUDGET_EXCEEDED',
        category: 'budget',
        priority: 'high',
        title: 'Budget Exceeded',
        message: `You've exceeded your budget by ${utilization - 100}%. Review your spending to get back on track.`,
        trend: 'up',
      });
    } else if (utilization >= 80) {
      insights.push({
        type: 'BUDGET_WARNING',
        category: 'budget',
        priority: 'medium',
        title: 'Approaching Budget Limit',
        message: `You've used ${utilization}% of your budget. Be mindful of remaining expenses this month.`,
        trend: 'up',
      });
    } else if (utilization <= 50) {
      insights.push({
        type: 'BUDGET_UNDER_UTILIZED',
        category: 'budget',
        priority: 'low',
        title: 'Budget Under-Utilized',
        message: `You've only used ${utilization}% of your budget. Consider allocating more to savings or investments.`,
        trend: 'down',
      });
    } else {
      insights.push({
        type: 'BUDGET_ON_TRACK',
        category: 'budget',
        priority: 'low',
        title: 'Budget On Track',
        message: `You're using ${utilization}% of your budget effectively. Good discipline!`,
        trend: 'stable',
      });
    }
  }

  // --- Savings Insights ---

  if (cashFlow && cashFlow.savingsTrend && cashFlow.savingsTrend.length > 0) {
    const savingsTrend = cashFlow.savingsTrend;
    const recentSavings = savingsTrend.slice(-3).map(s => s.value);
    const avgSavings = Math.round(recentSavings.reduce((a, b) => a + b, 0) / recentSavings.length);

    if (avgSavings > 0) {
      const trend = savingsTrend[savingsTrend.length - 1];
      const previous = savingsTrend[savingsTrend.length - 2];
      const change = previous ? trend.value - previous.value : 0;

      if (change > 0) {
        insights.push({
          type: 'SAVINGS_INCREASED',
          category: 'saving',
          priority: 'high',
          title: 'Savings Increased',
          message: `Your savings improved by ₹${change.toLocaleString()} this month. Keep up the good work!`,
          trend: 'up',
        });
      } else if (change < 0) {
        insights.push({
          type: 'SAVINGS_DECREASED',
          category: 'saving',
          priority: 'medium',
          title: 'Savings Decreased',
          message: `Your savings dropped by ₹${Math.abs(change).toLocaleString()} this month. Try to maintain consistent savings.`,
          trend: 'down',
        });
      }
    }
  }

  // --- Goal Insights ---

  if (goalAnalytics && goalAnalytics.completionRate !== undefined) {
    const completionRate = goalAnalytics.completionRate;

    if (completionRate >= 75) {
      insights.push({
        type: 'GOAL_NEAR_COMPLETION',
        category: 'goal',
        priority: 'high',
        title: 'Goal Near Completion',
        message: `You're ${completionRate}% toward your goal. Almost there!`,
        trend: 'up',
      });
    } else if (completionRate >= 50) {
      insights.push({
        type: 'GOAL_HALFWAY',
        category: 'goal',
        priority: 'medium',
        title: 'Halfway to Goal',
        message: `You've completed ${completionRate}% of your goal. Stay focused to reach it.`,
        trend: 'stable',
      });
    } else if (completionRate > 0) {
      insights.push({
        type: 'GOAL_PROGRESS',
        category: 'goal',
        priority: 'low',
        title: 'Goal Progress',
        message: `You're ${completionRate}% toward your goal. Keep contributing regularly.`,
        trend: 'stable',
      });
    }
  }

  // --- Financial Health Insights ---

  if (financialHealth && financialHealth.score !== undefined) {
    const score = financialHealth.score;
    const previousScore = financialHealth.previousScore;

    if (previousScore !== undefined) {
      const change = score - previousScore;

      if (change > 5) {
        insights.push({
          type: 'FINANCIAL_HEALTH_IMPROVED',
          category: 'general',
          priority: 'high',
          title: 'Financial Health Improved',
          message: `Your financial health score improved by ${change} points to ${score}. Excellent progress!`,
          trend: 'up',
        });
      } else if (change < -5) {
        insights.push({
          type: 'FINANCIAL_HEALTH_DECLINED',
          category: 'general',
          priority: 'high',
          title: 'Financial Health Declined',
          message: `Your financial health score dropped by ${Math.abs(change)} points to ${score}. Review your recent expenses.`,
          trend: 'down',
        });
      }
    }

    if (score >= 80) {
      insights.push({
        type: 'EXCELLENT_FINANCIAL_HEALTH',
        category: 'general',
        priority: 'medium',
        title: 'Excellent Financial Health',
        message: `Your score of ${score} indicates excellent financial management. Maintain your current habits!`,
        trend: 'stable',
      });
    }
  }

  // --- Pocket Money Utilization ---

  if (cashFlow && cashFlow.income && cashFlow.expenses) {
    const utilization = Math.round((cashFlow.expenses / cashFlow.income) * 100);

    if (utilization < 50) {
      insights.push({
        type: 'POCKET_MONEY_UNDER_UTILIZED',
        category: 'spending',
        priority: 'low',
        title: 'Pocket Money Under-Utilized',
        message: `You're only using ${utilization}% of your pocket money. Consider increasing savings or investments.`,
        trend: 'down',
      });
    } else if (utilization > 90) {
      insights.push({
        type: 'POCKET_MONEY_OVER_UTILIZED',
        category: 'spending',
        priority: 'high',
        title: 'Pocket Money Over-Utilized',
        message: `You're using ${utilization}% of your pocket money. This leaves little room for savings.`,
        trend: 'up',
      });
    }
  }

  // Deduplicate by type
  const seen = new Set();
  return insights.filter(insight => {
    if (seen.has(insight.type)) return false;
    seen.add(insight.type);
    return true;
  });
};