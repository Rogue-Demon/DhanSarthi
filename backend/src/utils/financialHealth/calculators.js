/**
 * Financial Health Calculators
 *
 * Each calculator is a pure function.
 * Input: raw financial data
 * Output: calculated metrics
 *
 * These are designed to be independently testable and extensible.
 */

/**
 * Calculate savings ratio.
 * Ratio = (income - expenses) / income * 100
 * Returns integer percentage 0-100.
 */
export const calculateSavingsRatio = (income, expenses) => {
  if (!income || income <= 0) return 0;
  const savings = income - (expenses || 0);
  const ratio = Math.round((savings / income) * 100);
  return Math.max(0, Math.min(100, ratio));
};

/**
 * Calculate expense ratio.
 * Ratio = expenses / income * 100
 * Returns integer percentage 0-100.
 */
export const calculateExpenseRatio = (income, expenses) => {
  if (!income || income <= 0) return 0;
  const ratio = Math.round(((expenses || 0) / income) * 100);
  return Math.max(0, Math.min(100, ratio));
};

/**
 * Calculate budget utilization percentage.
 * Utilization = spent / budget * 100
 * Returns integer percentage 0-100+ (can exceed 100 if overspent).
 */
export const calculateBudgetUtilization = (spent, budget) => {
  if (!budget || budget <= 0) return 0;
  return Math.round(((spent || 0) / budget) * 100);
};

/**
 * Calculate goal completion percentage.
 * Returns integer 0-100.
 */
export const calculateGoalCompletion = (current, target) => {
  if (!target || target <= 0) return 0;
  const progress = Math.round(((current || 0) / target) * 100);
  return Math.min(100, Math.max(0, progress));
};

/**
 * Calculate education expense percentage of total income.
 */
export const calculateEducationExpenseRatio = (educationExpense, totalIncome) => {
  if (!totalIncome || totalIncome <= 0) return 0;
  const ratio = Math.round(((educationExpense || 0) / totalIncome) * 100);
  return Math.max(0, Math.min(100, ratio));
};

/**
 * Calculate current savings (income - expenses).
 */
export const calculateCurrentSavings = (income, expenses) => {
  return Math.max(0, (income || 0) - (expenses || 0));
};

/**
 * Calculate remaining budget.
 */
export const calculateRemainingBudget = (budget, spent) => {
  return Math.max(0, (budget || 0) - (spent || 0));
};

/**
 * Estimate monthly income from pocket money and other sources.
 * For students, pocket money is the primary income.
 */
export const estimateMonthlyIncome = (monthlyPocketMoney, otherIncome = 0) => {
  return (monthlyPocketMoney || 0) + (otherIncome || 0);
};

/**
 * Estimate monthly expenses as a percentage of pocket money.
 * Default assumption: 70% of pocket money is spent.
 */
export const estimateMonthlyExpenses = (monthlyPocketMoney, customExpenses) => {
  if (customExpenses !== undefined && customExpenses !== null) {
    return customExpenses;
  }
  return Math.round((monthlyPocketMoney || 0) * 0.7);
};