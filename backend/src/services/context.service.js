import { StudentProfile } from '../models/StudentProfile.js';
import { User } from '../models/User.js';
import { generateStudentAnalytics } from './analytics.service.js';
import { generateStudentFinancialHealthReport } from './financialHealth.service.js';

/**
 * ContextService
 *
 * Builds a comprehensive financial context object for AI-powered features.
 * Aggregates data from multiple sources into a single structured payload.
 *
 * This context will be sent to Gemini for personalized financial advice.
 */

/**
 * Fetch user basic information.
 */
const fetchUser = async (userId) => {
  const user = await User.findById(userId).select('fullName email phone role profileImage profileCompleted isVerified');
  if (!user) return null;
  return {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    role: user.role,
    profileImage: user.profileImage,
    profileCompleted: user.profileCompleted,
    isVerified: user.isVerified,
  };
};

/**
 * Fetch student profile information.
 */
const fetchStudentProfile = async (userId) => {
  const profile = await StudentProfile.findOne({ userId });
  if (!profile) return null;

  return {
    id: profile._id,
    college: profile.college,
    course: profile.course,
    year: profile.year,
    semester: profile.semester,
    dateOfBirth: profile.dateOfBirth,
    gender: profile.gender,
    address: profile.address,
    city: profile.city,
    state: profile.state,
    country: profile.country,
    monthlyPocketMoney: profile.monthlyPocketMoney,
    educationType: profile.educationType,
    guardianName: profile.guardianName,
    guardianPhone: profile.guardianPhone,
    financialGoal: profile.financialGoal,
    learningLevel: profile.learningLevel,
    profileCompletion: profile.profileCompletion,
  };
};

/**
 * Build budget summary from analytics data.
 */
const buildBudgetSummary = (analytics) => {
  if (!analytics) return null;

  const { budgetAllocation, expenseBreakdown, cashFlow } = analytics;

  if (!budgetAllocation && !expenseBreakdown) return null;

  return {
    totalBudget: budgetAllocation?.total || 0,
    totalSpent: budgetAllocation?.spent || 0,
    remaining: budgetAllocation?.remaining || 0,
    utilization: budgetAllocation?.utilization || 0,
    categories: budgetAllocation?.categories || [],
    expenseBreakdown: expenseBreakdown || null,
    monthlyIncome: cashFlow?.monthlyIncome || 0,
    monthlyExpenses: cashFlow?.monthlyExpenses || 0,
    monthlySavings: cashFlow?.monthlySavings || 0,
    savingsRate: cashFlow?.savingsRate || 0,
  };
};

/**
 * Build goal summary from analytics data.
 */
const buildGoalSummary = (analytics) => {
  if (!analytics || !analytics.goalAnalytics) return null;

  const { goalAnalytics } = analytics;

  return {
    hasGoal: goalAnalytics.hasGoal,
    completionRate: goalAnalytics.completionRate,
    current: goalAnalytics.current,
    target: goalAnalytics.target,
    velocity: goalAnalytics.velocity,
    estimatedCompletion: goalAnalytics.estimatedCompletion,
    remaining: goalAnalytics.remaining,
  };
};

/**
 * Build upcoming expenses summary.
 */
const buildUpcomingExpenses = (analytics, profile) => {
  const expenses = [];

  if (analytics?.educationExpenses) {
    expenses.push({
      type: 'education',
      description: 'Education fees',
      amount: analytics.educationExpenses.total,
      paid: analytics.educationExpenses.paid,
      remaining: analytics.educationExpenses.remaining,
      nextDue: analytics.educationExpenses.nextDue,
    });
  }

  return expenses;
};

/**
 * Build recent behavior summary from analytics insights.
 */
const buildRecentBehaviour = (analytics) => {
  if (!analytics || !analytics.insights) return [];

  return analytics.insights.slice(0, 5).map((insight) => ({
    type: insight.type,
    category: insight.category,
    priority: insight.priority,
    title: insight.title,
    message: insight.message,
    trend: insight.trend,
  }));
};

/**
 * Build risk summary from financial health report.
 */
const buildRiskSummary = (financialHealth) => {
  if (!financialHealth || !financialHealth.risks) return [];

  return financialHealth.risks.map((risk) => ({
    type: risk.type,
    severity: risk.severity,
    message: risk.message,
    metric: risk.metric,
    value: risk.value,
  }));
};

/**
 * Build strength summary from financial health report.
 */
const buildStrengthSummary = (financialHealth) => {
  if (!financialHealth || !financialHealth.strengths) return [];

  return financialHealth.strengths.map((strength) => ({
    type: strength.type,
    severity: strength.severity,
    message: strength.message,
    metric: strength.metric,
    value: strength.value,
  }));
};

/**
 * Build recommendations from financial health report.
 */
const buildRecommendations = (financialHealth) => {
  if (!financialHealth || !financialHealth.recommendations) return [];

  return financialHealth.recommendations.map((rec) => ({
    category: rec.category,
    priority: rec.priority,
    title: rec.title,
    description: rec.description,
    impact: rec.impact,
  }));
};

/**
 * Build current situation summary.
 */
const buildCurrentSituation = (user, profile, analytics, financialHealth) => {
  const parts = [];

  // User info
  if (user) {
    parts.push(`Student: ${user.fullName}`);
  }

  // Education info
  if (profile) {
    if (profile.college || profile.course) {
      parts.push(`studying ${profile.course || 'a course'} at ${profile.college || 'N/A'}`);
    }
    if (profile.year) {
      parts.push(`Year ${profile.year}`);
    }
  }

  // Financial snapshot
  if (analytics?.cashFlow) {
    const { monthlyIncome, monthlyExpenses, savingsRate } = analytics.cashFlow;
    parts.push(`Monthly pocket money: ₹${monthlyIncome.toLocaleString()}`);
    parts.push(`Monthly expenses: ₹${monthlyExpenses.toLocaleString()}`);
    parts.push(`Savings rate: ${savingsRate}%`);
  }

  // Financial health
  if (financialHealth) {
    parts.push(`Financial health score: ${financialHealth.financialHealthScore}/100 (${financialHealth.rating})`);
  }

  return parts.join('. ') + '.';
};

/**
 * Build overall summary from financial health report.
 */
const buildOverallSummary = (financialHealth) => {
  if (!financialHealth) return 'No financial data available yet.';

  return financialHealth.summary || 'Financial health analysis in progress.';
};

/**
 * Main function to build complete context for a student.
 */
export const buildStudentContext = async (userId) => {
  // Fetch all required data in parallel
  const [user, profile, analytics, financialHealth] = await Promise.all([
    fetchUser(userId),
    fetchStudentProfile(userId),
    generateStudentAnalytics(userId),
    generateStudentFinancialHealthReport(userId),
  ]);

  // Handle missing data gracefully
  if (!user || !profile) {
    return null;
  }

  // Build structured context
  const context = {
    student: {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      phone: user.phone,
      role: user.role,
      profileImage: user.profileImage,
      profileCompleted: user.profileCompleted,
      isVerified: user.isVerified,
    },
    profile: {
      id: profile.id,
      college: profile.college,
      course: profile.course,
      year: profile.year,
      semester: profile.semester,
      dateOfBirth: profile.dateOfBirth,
      gender: profile.gender,
      address: profile.address,
      city: profile.city,
      state: profile.state,
      country: profile.country,
      monthlyPocketMoney: profile.monthlyPocketMoney,
      educationType: profile.educationType,
      guardianName: profile.guardianName,
      guardianPhone: profile.guardianPhone,
      financialGoal: profile.financialGoal,
      learningLevel: profile.learningLevel,
      profileCompletion: profile.profileCompletion,
    },
    budget: buildBudgetSummary(analytics),
    analytics: analytics || null,
    goals: buildGoalSummary(analytics),
    financialHealth: financialHealth || null,
    risks: buildRiskSummary(financialHealth),
    strengths: buildStrengthSummary(financialHealth),
    recommendations: buildRecommendations(financialHealth),
    upcomingExpenses: buildUpcomingExpenses(analytics, profile),
    recentBehaviour: buildRecentBehaviour(analytics),
    summary: buildOverallSummary(financialHealth),
    currentSituation: buildCurrentSituation(user, profile, analytics, financialHealth),
  };

  return context;
};

/**
 * Get context for authenticated student.
 * This is the main entry point for the context API.
 */
export const getStudentContext = async (userId) => {
  const context = await buildStudentContext(userId);

  if (!context) {
    return null;
  }

  return {
    success: true,
    message: 'Financial context built successfully.',
    data: context,
  };
};