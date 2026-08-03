import { BusinessProfile } from '../models/BusinessProfile.js';
import { ProfessionalProfile } from '../models/ProfessionalProfile.js';
import { StudentProfile } from '../models/StudentProfile.js';

export const getStudentDashboard = async (userId) => {
  const profile = await StudentProfile.findOne({ userId });

  return {
    welcome: {
      name: 'Student',
      message: 'Welcome back! Here is your financial overview.',
    },
    savingsProgress: {
      current: profile?.monthlyPocketMoney ? profile.monthlyPocketMoney * 0.3 : 3000,
      target: 10000,
      percentage: 30,
    },
    pocketMoneySummary: {
      monthly: profile?.monthlyPocketMoney || 5000,
      spent: 3500,
      remaining: 1500,
    },
    monthlyBudget: {
      allocated: 5000,
      spent: 3500,
      remaining: 1500,
      categories: [
        { name: 'Books & Supplies', spent: 1200, allocated: 1500 },
        { name: 'Food', spent: 800, allocated: 1000 },
        { name: 'Transport', spent: 500, allocated: 500 },
        { name: 'Entertainment', spent: 600, allocated: 800 },
        { name: 'Others', spent: 400, allocated: 1200 },
      ],
    },
    educationFinance: {
      totalFees: 45000,
      paid: 25000,
      remaining: 20000,
      nextInstallment: '15 Aug 2026',
    },
    upcomingFees: [
      { name: 'Semester Fees', amount: 20000, dueDate: '15 Aug 2026', status: 'pending' },
      { name: 'Library Fee', amount: 500, dueDate: '20 Aug 2026', status: 'pending' },
    ],
    learningProgress: {
      completed: profile?.learningProgress || 45,
      totalCourses: 12,
      inProgress: 3,
    },
    aiTip: 'You are spending 14% more on entertainment this month. Consider setting a weekly limit to boost your savings.',
    quickActions: [
      { name: 'Set Budget', icon: 'wallet', path: '/student/money-management' },
      { name: 'Track Goals', icon: 'target', path: '/student/financial-goal' },
      { name: 'Learn', icon: 'book', path: '/student/investment' },
      { name: 'AI Advisor', icon: 'bot', path: '/ai-advisor' },
    ],
  };
};

export const getProfessionalDashboard = async (userId) => {
  const profile = await ProfessionalProfile.findOne({ userId });

  return {
    welcome: {
      name: profile?.company || 'Professional',
      message: 'Here is your financial snapshot for today.',
    },
    financialHealth: {
      score: 76,
      rating: 'Good',
      factors: [
        { name: 'Savings', value: 78 },
        { name: 'Budget', value: 71 },
        { name: 'Investments', value: 64 },
        { name: 'Insurance', value: 82 },
        { name: 'Debt Management', value: 76 },
      ],
    },
    incomeVsExpense: {
      monthly: {
        income: profile?.monthlyIncome || 92000,
        expense: profile?.monthlyExpense || 42300,
        savings: 49700,
        savingsRate: 54,
      },
      chart: [58, 72, 48, 78, 66, 86],
    },
    aiDailyBrief: {
      title: 'Your salary is working harder this month.',
      description: 'Salary was credited, your savings rate improved by 4%, and expenses are trending lower. Consider moving ₹3,000 to your emergency fund today.',
      action: 'View your plan',
    },
    upcomingTimeline: [
      { date: 'Today', title: 'Salary expected', description: 'Monthly salary credit', icon: 'banknote', color: 'emerald' },
      { date: '24 Jul', title: 'Electricity bill', description: 'Due in 1 day · ₹1,450', icon: 'receipt', color: 'amber' },
      { date: '28 Jul', title: 'SIP investment', description: 'Nifty 50 Index Fund · ₹5,000', icon: 'trending-up', color: 'sky' },
      { date: '01 Aug', title: 'Home loan EMI', description: 'Upcoming payment · ₹18,500', icon: 'home', color: 'violet' },
      { date: '12 Aug', title: 'Health insurance', description: 'Policy renewal reminder', icon: 'shield', color: 'rose' },
    ],
    quickActions: [
      { name: 'Budget Planner', icon: 'wallet', path: '/budget' },
      { name: 'Manage Income', icon: 'banknote', path: '/finances/income' },
      { name: 'Manage Expenses', icon: 'receipt', path: '/finances/expenses' },
      { name: 'Investments', icon: 'trending-up', path: '/investments/sip' },
      { name: 'Insurance', icon: 'shield', path: '/investments/insurance' },
      { name: 'Financial Reports', icon: 'chart', path: '/reports' },
    ],
    aiRecommendations: [
      {
        priority: 'High priority',
        title: 'Increase your emergency fund',
        description: 'Your emergency fund is a little under your comfort target. Moving ₹3,000 today will bring it closer to 3 months of expenses.',
        benefit: '₹3,000 toward peace of mind',
      },
      {
        priority: 'Worth reviewing',
        title: 'Reduce dining expenses',
        description: 'You are 14% above your dining budget this month. A small adjustment keeps your savings on track.',
        benefit: 'Save about ₹1,800/month',
      },
      {
        priority: 'Growth opportunity',
        title: 'Increase your SIP',
        description: 'Your savings rate grew this month. Redirecting ₹1,000 to your SIP keeps that progress working long term.',
        benefit: 'Potentially ₹7.2L more',
      },
    ],
  };
};

export const getBusinessDashboard = async (userId) => {
  const profile = await BusinessProfile.findOne({ userId });

  return {
    welcome: {
      name: profile?.businessName || 'Business',
      message: 'Here is your business financial overview.',
    },
    revenueAnalytics: {
      monthly: profile?.annualRevenue ? profile.annualRevenue / 12 : 185000,
      growth: 12,
      chart: [42, 50, 46, 58, 55, 64, 60, 68],
    },
    expenseAnalytics: {
      monthly: 78000,
      growth: -6.8,
      categories: [
        { name: 'Inventory', spent: 35000, allocated: 40000 },
        { name: 'Salaries', spent: 28000, allocated: 30000 },
        { name: 'Rent', spent: 8000, allocated: 8000 },
        { name: 'Utilities', spent: 4500, allocated: 5000 },
        { name: 'Marketing', spent: 3000, allocated: 5000 },
      ],
    },
    cashFlow: {
      current: profile?.cashFlow || 107000,
      inflow: 185000,
      outflow: 78000,
    },
    gstReminder: {
      dueDate: '15 Aug 2026',
      amount: 28500,
      status: 'pending',
    },
    invoiceSummary: {
      total: 12,
      paid: 8,
      pending: 4,
      overdue: 1,
      totalAmount: 425000,
    },
    businessPerformance: {
      profitMargin: 42,
      growthRate: 18,
      yoyGrowth: 24,
    },
    aiInsights: [
      {
        priority: 'High priority',
        title: 'Optimize inventory costs',
        description: 'Your inventory costs are 19% above last month. Consider negotiating with suppliers for better rates.',
        benefit: 'Potential savings of ₹7,000/month',
      },
      {
        priority: 'Worth reviewing',
        title: 'Review GST filing',
        description: 'Your GST filing is due in 15 days. Ensure all invoices are accounted for to avoid late fees.',
        benefit: 'Avoid ₹1,000 penalty',
      },
      {
        priority: 'Growth opportunity',
        title: 'Expand marketing budget',
        description: 'Your ROI on marketing spend increased by 24% this quarter. Consider reinvesting in high-performing channels.',
        benefit: 'Potential 15% revenue growth',
      },
    ],
    quickActions: [
      { name: 'Add Invoice', icon: 'file-text', path: '/invoices' },
      { name: 'Record Expense', icon: 'receipt', path: '/expenses' },
      { name: 'View Cash Flow', icon: 'bar-chart', path: '/cash-flow' },
      { name: 'GST Center', icon: 'file', path: '/gst-management' },
      { name: 'Financial Reports', icon: 'chart', path: '/reports' },
      { name: 'AI Advisor', icon: 'bot', path: '/ai-advisor' },
    ],
  };
};

export const getDashboardByRole = async (userId, role) => {
  switch (role) {
    case 'student':
      return getStudentDashboard(userId);
    case 'working-professional':
      return getProfessionalDashboard(userId);
    case 'business':
      return getBusinessDashboard(userId);
    default:
      const error = new Error('Invalid user role.');
      error.statusCode = 400;
      throw error;
  }
};
