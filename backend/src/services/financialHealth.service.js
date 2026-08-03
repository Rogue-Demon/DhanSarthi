import { StudentProfile } from '../models/StudentProfile.js';
import {
  calculateSavingsRatio,
  calculateExpenseRatio,
  calculateBudgetUtilization,
  calculateGoalCompletion,
  calculateEducationExpenseRatio,
  calculateCurrentSavings,
  calculateRemainingBudget,
  estimateMonthlyIncome,
  estimateMonthlyExpenses,
} from '../utils/financialHealth/calculators.js';
import {
  calculateSubScores,
  calculateOverallScore,
  getScoreRating,
} from '../utils/financialHealth/scoring.js';
import { detectRisks, detectStrengths } from '../utils/financialHealth/riskDetection.js';
import { generateRecommendations } from '../utils/financialHealth/recommendations.js';

/**
 * FinancialHealthService
 *
 * Enterprise-grade financial health analysis engine for students.
 *
 * Architecture:
 *   1. fetchRawData()      — loads data from StudentProfile and other sources
 *   2. computeMetrics()    — runs pure calculators
 *   3. evaluateScore()     — runs scoring engine
 *   4. detectFindings()    — runs risk and strength detection
 *   5. generateRecs()      — runs recommendation engine
 *   6. buildReport()       — assembles the complete report
 *
 * Each step is isolated and independently testable.
 */

const DEFAULT_BUDGET_CATEGORIES = [
  { name: 'Books & Supplies', allocated: 1500 },
  { name: 'Food', allocated: 1000 },
  { name: 'Transport', allocated: 500 },
  { name: 'Entertainment', allocated: 800 },
  { name: 'Others', allocated: 1200 },
];

/**
 * Fetch raw financial data for a student.
 */
const fetchRawData = async (userId) => {
  const profile = await StudentProfile.findOne({ userId });

  if (!profile) {
    return null;
  }

  return {
    profile,
    // Budget data — from profile or defaults
    budgetCategories: DEFAULT_BUDGET_CATEGORIES,
    // Financial goal from profile
    financialGoal: profile.financialGoal || null,
    // Education data
    hasEducationData: Boolean(profile.college || profile.course),
    // Upcoming fees estimation based on college/course
    upcomingFeeAmount: 0,
    hasUpcomingEducationFee: false,
    // Emergency fund (for students, savings = pocket money not spent)
    hasEmergencyFund: false,
    // Goal progress (placeholder — enhanced when goal tracking is implemented)
    goalCurrent: 0,
    goalTarget: 0,
    hasGoal: Boolean(profile.financialGoal),
  };
};

/**
 * Derive estimated budget spent from pocket money.
 * Assumes the student spends 70% of pocket money by default.
 * Budget categories split proportionally.
 */
const estimateBudgetSpent = (monthlyPocketMoney) => {
  const totalSpent = Math.round((monthlyPocketMoney || 0) * 0.7);
  const categoryAllocations = DEFAULT_BUDGET_CATEGORIES;
  const totalAllocated = categoryAllocations.reduce((sum, c) => sum + c.allocated, 0);

  return categoryAllocations.map((cat) => ({
    name: cat.name,
    allocated: cat.allocated,
    spent: Math.round((cat.allocated / totalAllocated) * totalSpent),
  }));
};

/**
 * Compute all financial metrics from raw data.
 */
const computeMetrics = (rawData) => {
  if (!rawData) return null;

  const { profile, budgetCategories, hasEducationData, financialGoal, upcomingFeeAmount, hasUpcomingEducationFee, hasGoal } = rawData;

  const monthlyPocketMoney = profile.monthlyPocketMoney || 0;
  const income = estimateMonthlyIncome(monthlyPocketMoney);
  const expenses = estimateMonthlyExpenses(monthlyPocketMoney);
  const savings = calculateCurrentSavings(income, expenses);
  const savingsRatio = calculateSavingsRatio(income, expenses);
  const expenseRatio = calculateExpenseRatio(income, expenses);

  // Budget
  const budgetCategoriesWithSpent = estimateBudgetSpent(monthlyPocketMoney);
  const totalBudget = budgetCategories.reduce((sum, c) => sum + c.allocated, 0);
  const totalSpent = budgetCategoriesWithSpent.reduce((sum, c) => sum + c.spent, 0);
  const budgetUtilization = calculateBudgetUtilization(totalSpent, totalBudget);
  const remainingBudget = calculateRemainingBudget(totalBudget, totalSpent);

  // Goals
  const goalCompletion = calculateGoalCompletion(0, 0);

  // Education
  const educationExpenseRatio = calculateEducationExpenseRatio(
    hasEducationData && monthlyPocketMoney > 0 ? monthlyPocketMoney * 0.2 : 0,
    income,
  );

  return {
    income,
    expenses,
    savings,
    savingsRatio,
    expenseRatio,
    monthlyPocketMoney,
    totalBudget,
    totalSpent,
    budgetUtilization,
    remainingBudget,
    budgetCategories: budgetCategoriesWithSpent,
    goalCompletion,
    hasGoal,
    goalCurrent: 0,
    goalTarget: 0,
    educationExpenseRatio,
    hasEducationData,
    hasUpcomingEducationFee,
    upcomingFeeAmount: upcomingFeeAmount || 0,
    hasEmergencyFund: savingsRatio >= 20,
    hasBudgetData: monthlyPocketMoney > 0,
  };
};

/**
 * Build the complete financial health report.
 */
export const generateStudentFinancialHealthReport = async (userId) => {
  const rawData = await fetchRawData(userId);

  if (!rawData) {
    return null;
  }

  // Step 2: Compute metrics
  const metrics = computeMetrics(rawData);

  // Step 3: Evaluate score
  const subScores = calculateSubScores(metrics);
  const overallScore = calculateOverallScore(subScores);
  const rating = getScoreRating(overallScore);

  // Step 4: Detect risks and strengths
  const risks = detectRisks(metrics);
  const strengths = detectStrengths(metrics);

  // Step 5: Generate recommendations
  const recommendations = generateRecommendations(metrics, risks, strengths);

  // Step 6: Build summary
  const summary = buildSummary(metrics, overallScore, rating, strengths.length, risks.length);

  // Step 7: Assemble report
  return {
    financialHealthScore: overallScore,
    rating,
    summary,
    strengths,
    risks,
    recommendations,
    analytics: {
      savings: {
        current: metrics.savings,
        monthlyIncome: metrics.income,
        monthlyExpenses: metrics.expenses,
        savingsRatio: metrics.savingsRatio,
        expenseRatio: metrics.expenseRatio,
      },
      expenses: {
        total: metrics.expenses,
        categories: metrics.budgetCategories,
        expenseRatio: metrics.expenseRatio,
      },
      budget: {
        total: metrics.totalBudget,
        spent: metrics.totalSpent,
        remaining: metrics.remainingBudget,
        utilization: metrics.budgetUtilization,
        categories: metrics.budgetCategories,
      },
      goals: {
        hasGoal: metrics.hasGoal,
        completion: metrics.goalCompletion,
        current: metrics.goalCurrent,
        target: metrics.goalTarget,
      },
      education: {
        hasData: metrics.hasEducationData,
        expenseRatio: metrics.educationExpenseRatio,
        hasUpcomingFee: metrics.hasUpcomingEducationFee,
        upcomingFeeAmount: metrics.upcomingFeeAmount,
      },
      scoreBreakdown: {
        overall: overallScore,
        subScores,
      },
    },
  };
};

/**
 * Build a human-readable summary string.
 */
const buildSummary = (metrics, score, rating, strengthCount, riskCount) => {
  const parts = [];

  if (score >= 70) {
    parts.push(`Your financial health is ${rating.toLowerCase()}.`);
  } else if (score >= 50) {
    parts.push(`Your financial health is ${rating.toLowerCase()}. There's room for improvement.`);
  } else {
    parts.push(`Your financial health needs attention. Let's work on improving it.`);
  }

  if (metrics.savingsRatio > 0) {
    parts.push(`You're saving ${metrics.savingsRatio}% of your monthly income.`);
  } else {
    parts.push(`You're not currently saving. Start setting aside some money each month.`);
  }

  if (metrics.hasBudgetData) {
    if (metrics.budgetUtilization > 100) {
      parts.push(`Your spending exceeds your budget by ${metrics.budgetUtilization - 100}%.`);
    } else {
      parts.push(`You're using ${metrics.budgetUtilization}% of your budget.`);
    }
  }

  if (strengthCount > 0) {
    parts.push(`You have ${strengthCount} financial strength${strengthCount > 1 ? 's' : ''}.`);
  }

  if (riskCount > 0) {
    parts.push(`${riskCount} area${riskCount > 1 ? 's' : ''} need${riskCount === 1 ? 's' : ''} attention.`);
  }

  return parts.join(' ');
};

/**
 * Get financial health data for the student dashboard.
 * Lightweight version that returns only the data needed by the dashboard widgets.
 */
export const getStudentFinancialHealthForDashboard = async (userId) => {
  const report = await generateStudentFinancialHealthReport(userId);

  if (!report) {
    return null;
  }

  return {
    financialHealthScore: report.financialHealthScore,
    rating: report.rating,
    summary: report.summary,
    strengths: report.strengths.slice(0, 3),
    risks: report.risks.slice(0, 3),
    recommendations: report.recommendations.slice(0, 3),
    analytics: report.analytics,
  };
};