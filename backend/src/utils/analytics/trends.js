/**
 * Analytics Trend Calculators
 *
 * Pure functions for computing financial trends from time-series data.
 * Designed to be reusable across student, professional, and business dashboards.
 */

/**
 * Calculate month-over-month change percentage.
 */
export const calculateMoMChange = (current, previous) => {
  if (!previous || previous === 0) return current > 0 ? 100 : 0;
  return Math.round(((current - previous) / previous) * 100);
};

/**
 * Calculate average of an array of numbers.
 */
export const calculateAverage = (values) => {
  if (!values || values.length === 0) return 0;
  return Math.round(values.reduce((sum, val) => sum + val, 0) / values.length);
};

/**
 * Calculate trend direction and strength.
 * Returns { direction: 'up'|'down'|'stable', strength: number, percentage: number }
 */
export const calculateTrend = (values) => {
  if (!values || values.length < 2) {
    return { direction: 'stable', strength: 0, percentage: 0 };
  }

  const recent = values.slice(-3);
  const older = values.slice(0, 3);
  
  const recentAvg = calculateAverage(recent);
  const olderAvg = calculateAverage(older);
  
  const change = calculateMoMChange(recentAvg, olderAvg);
  
  if (change > 5) return { direction: 'up', strength: Math.min(100, Math.abs(change)), percentage: change };
  if (change < -5) return { direction: 'down', strength: Math.min(100, Math.abs(change)), percentage: change };
  return { direction: 'stable', strength: 0, percentage: change };
};

/**
 * Generate monthly trend data for charts.
 * Returns array of { month, value } objects.
 */
export const generateMonthlyTrend = (dataPoints, months = 6) => {
  const now = new Date();
  const trend = [];
  
  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthKey = date.toISOString().slice(0, 7); // YYYY-MM
    const monthName = date.toLocaleString('default', { month: 'short', year: 'numeric' });
    
    const value = dataPoints[monthKey] || 0;
    trend.push({ month: monthName, value, monthKey });
  }
  
  return trend;
};

/**
 * Calculate growth rate over a period.
 */
export const calculateGrowthRate = (startValue, endValue, periods = 1) => {
  if (!startValue || startValue === 0) return 0;
  const growth = ((endValue - startValue) / startValue) * 100;
  return Math.round(growth / periods);
};

/**
 * Find peak value in an array.
 */
export const findPeak = (values) => {
  if (!values || values.length === 0) return null;
  const max = Math.max(...values);
  const index = values.indexOf(max);
  return { value: max, index };
};

/**
 * Find lowest value in an array.
 */
export const findLowest = (values) => {
  if (!values || values.length === 0) return null;
  const min = Math.min(...values);
  const index = values.indexOf(min);
  return { value: min, index };
};