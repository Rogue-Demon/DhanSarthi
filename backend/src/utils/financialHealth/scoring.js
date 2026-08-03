/**
 * Financial Health Score Engine
 *
 * The score (0-100) is computed from five modular sub-scores.
 * Each sub-score is independently weighted.
 *
 * Sub-scores:
 *   - Savings Habit       (25%)
 *   - Budget Discipline   (25%)
 *   - Goal Progress       (20%)
 *   - Education Financial  (15%)
 *   - Expense Management  (15%)
 *
 * Future sub-scores can be added by:
 *   1. Creating the calculator function
 *   2. Adding to the WEIGHTS map
 *   3. Including in calculateSubScores()
 */

const WEIGHTS = {
  savingsHabit: 0.25,
  budgetDiscipline: 0.25,
  goalProgress: 0.20,
  educationFinancialStability: 0.15,
  expenseManagement: 0.15,
};

/**
 * Score for savings habit (0-100).
 * Higher savings ratio = higher score.
 * Ideal: >= 30% savings ratio
 */
export const scoreSavingsHabit = (savingsRatio) => {
  if (savingsRatio >= 40) return 100;
  if (savingsRatio >= 30) return 85;
  if (savingsRatio >= 20) return 65;
  if (savingsRatio >= 10) return 45;
  if (savingsRatio > 0) return 25;
  return 0;
};

/**
 * Score for budget discipline (0-100).
 * Based on budget utilization.
 * Ideal: 70-90% utilization (using most of budget but not overspending)
 */
export const scoreBudgetDiscipline = (budgetUtilization) => {
  if (budgetUtilization <= 0) return 0; // No budget tracking
  if (budgetUtilization <= 50) return 40; // Under-utilizing
  if (budgetUtilization <= 70) return 60;
  if (budgetUtilization <= 90) return 90; // Sweet spot
  if (budgetUtilization <= 100) return 75; // At limit
  if (budgetUtilization <= 120) return 40; // Overspent slightly
  return 20; // Overspent significantly
};

/**
 * Score for goal progress (0-100).
 * Based on percentage of goal achieved.
 */
export const scoreGoalProgress = (goalCompletion) => {
  if (goalCompletion >= 100) return 100;
  if (goalCompletion >= 75) return 85;
  if (goalCompletion >= 50) return 65;
  if (goalCompletion >= 25) return 40;
  if (goalCompletion > 0) return 20;
  return 0; // No goal or no progress
};

/**
 * Score for education financial stability (0-100).
 * Lower education expense ratio = more stable.
 */
export const scoreEducationFinancialStability = (educationExpenseRatio, hasEducationData) => {
  if (!hasEducationData) return 50; // Neutral - no education data
  if (educationExpenseRatio <= 10) return 90;
  if (educationExpenseRatio <= 25) return 75;
  if (educationExpenseRatio <= 40) return 55;
  if (educationExpenseRatio <= 60) return 35;
  return 15;
};

/**
 * Score for expense management (0-100).
 * Lower expense ratio = better.
 */
export const scoreExpenseManagement = (expenseRatio) => {
  if (expenseRatio <= 30) return 100;
  if (expenseRatio <= 50) return 80;
  if (expenseRatio <= 65) return 60;
  if (expenseRatio <= 80) return 40;
  if (expenseRatio <= 90) return 20;
  return 10;
};

/**
 * Calculate all sub-scores.
 * Returns { savingsHabit, budgetDiscipline, goalProgress, educationFinancialStability, expenseManagement }
 */
export const calculateSubScores = (metrics) => {
  return {
    savingsHabit: scoreSavingsHabit(metrics.savingsRatio),
    budgetDiscipline: scoreBudgetDiscipline(metrics.budgetUtilization),
    goalProgress: scoreGoalProgress(metrics.goalCompletion),
    educationFinancialStability: scoreEducationFinancialStability(
      metrics.educationExpenseRatio,
      metrics.hasEducationData,
    ),
    expenseManagement: scoreExpenseManagement(metrics.expenseRatio),
  };
};

/**
 * Calculate overall financial health score (0-100).
 */
export const calculateOverallScore = (subScores) => {
  let score = 0;
  for (const [key, weight] of Object.entries(WEIGHTS)) {
    score += (subScores[key] || 0) * weight;
  }
  return Math.round(Math.max(0, Math.min(100, score)));
};

/**
 * Get the rating label for a score.
 */
export const getScoreRating = (score) => {
  if (score >= 85) return 'Excellent';
  if (score >= 70) return 'Good';
  if (score >= 50) return 'Fair';
  if (score >= 30) return 'Needs Attention';
  return 'Critical';
};

export { WEIGHTS };